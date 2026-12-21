import { useEffect, useMemo, useState } from "react";
import { Box, Button, Chip, Skeleton, Stack, Tooltip, Typography } from "@mui/material";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import FavoriteBorderRoundedIcon from "@mui/icons-material/FavoriteBorderRounded";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import LiveTvOutlinedIcon from "@mui/icons-material/LiveTvOutlined";
import MovieOutlinedIcon from "@mui/icons-material/MovieOutlined";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import dayjs from "dayjs";
import CircularRate from "../components/common/CircularRate";
import Section from "../components/common/Section";
import ImageHeader from "../components/common/ImageHeader";
import MediaSlide from "../components/common/MediaSlide";
import CastSlide from "../components/media/CastSlide";
import VideoGallery from "../components/media/VideoGallery";
import ImageGallery from "../components/media/ImageGallery";
import TrailerDialog from "../components/media/TrailerDialog";
import MediaReviews from "../components/media/MediaReviews";
import WatchProviders from "../components/media/WatchProviders";
import MediaFacts from "../components/media/MediaFacts";
import SeasonsSlide from "../components/media/SeasonsSlide";
import ShareButton from "../components/common/ShareButton";
import { addRecentlyViewed } from "../utils/recentlyViewed";
import uiConfigs from "../configs/ui.configs";
import tmdbConfigs from "../api/configs/tmdb.configs";
import mediaApi from "../api/modules/media.api";
import favoriteApi from "../api/modules/favorite.api";
import { setGlobalLoading } from "../redux/features/globalLoadingSlice";
import { setAuthModalOpen } from "../redux/features/authModalSlice";
import { setAppState } from "../redux/features/appStateSlice";
import { addFavorite, removeFavorite } from "../redux/features/userSlice";
import favoriteUtil from "../utils/favorite.util";
import usePageTitle from "../hooks/usePageTitle";
import NotFound from "./NotFound";

const formatRuntime = (minutes) => {
    if (!minutes) return null;
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return h ? `${h}h ${m}m` : `${m}m`;
};

const MetaItem = ({ icon, children }) => (
    <Stack direction="row" spacing={0.75} alignItems="center" sx={{ color: "text.secondary" }}>
        {icon}
        <Typography fontWeight={500} fontSize={15}>{children}</Typography>
    </Stack>
);

const DetailSkeleton = () => (
    <>
        <Skeleton variant="rectangular" sx={{ height: { xs: "52vh", md: "70vh" }, minHeight: 340, maxHeight: 720 }} />
        <Box sx={{ ...uiConfigs.style.mainContent, marginTop: { xs: "-8rem", md: "-16rem" }, position: "relative" }}>
            <Stack direction={{ xs: "column", md: "row" }} spacing={4} alignItems={{ xs: "center", md: "flex-start" }}>
                <Skeleton variant="rounded" sx={{ width: { xs: "60%", sm: 260, md: 300 }, height: "auto", aspectRatio: "2 / 3", flexShrink: 0, borderRadius: 4 }} />
                <Box sx={{ flexGrow: 1, width: "100%", paddingTop: { md: 10 } }}>
                    <Skeleton sx={{ fontSize: "3rem" }} width="70%" />
                    <Skeleton width="40%" />
                    <Skeleton width="100%" />
                    <Skeleton width="95%" />
                    <Skeleton width="60%" />
                </Box>
            </Stack>
        </Box>
    </>
);

const MediaDetail = () => {
    const { mediaType, mediaId } = useParams();
    const { user, listFavorites } = useSelector((state) => state.user);
    const dispatch = useDispatch();

    const [media, setMedia] = useState(null);
    const [notFound, setNotFound] = useState(false);
    const [onRequest, setOnRequest] = useState(false);
    const [activeVideo, setActiveVideo] = useState(null);

    const validType = tmdbConfigs.isMediaType(mediaType);
    usePageTitle(media ? media.title || media.name : undefined);

    useEffect(() => {
        if (validType) dispatch(setAppState(mediaType));
    }, [mediaType, validType, dispatch]);

    useEffect(() => {
        if (!validType) return;
        let ignore = false;
        const getMedia = async () => {
            setMedia(null);
            setNotFound(false);
            dispatch(setGlobalLoading(true));
            const { response, err } = await mediaApi.getDetail({ mediaType, mediaId });
            if (ignore) return;
            dispatch(setGlobalLoading(false));

            if (response) {
                setMedia(response);
                addRecentlyViewed(response, mediaType);
                // Seed the store so the heart is right even before the favorites list loads.
                if (response.isFavorite && response.favoriteId) {
                    dispatch(addFavorite({
                        id: response.favoriteId,
                        mediaId: String(response.id),
                        mediaType,
                        mediaTitle: response.title || response.name,
                        mediaPoster: response.poster_path,
                        mediaRate: response.vote_average
                    }));
                }
            }
            if (err) {
                if (err.status === 404) setNotFound(true);
                else toast.error(err.message);
            }
        };
        getMedia();
        return () => { ignore = true; };
    }, [mediaType, mediaId, validType, dispatch]);

    const videos = useMemo(() => {
        const list = (media?.videos?.results ?? []).filter((v) => v.site === "YouTube");
        // Trailers first, then teasers, then everything else.
        const rank = (v) => (v.type === "Trailer" ? 0 : v.type === "Teaser" ? 1 : 2);
        return [...list].sort((a, b) => rank(a) - rank(b) || Number(b.official) - Number(a.official)).slice(0, 12);
    }, [media]);

    if (!validType || notFound) return <NotFound />;
    if (!media) return <DetailSkeleton />;

    // The Redux favorites list is the single source of truth for the heart.
    const isFavorite = Boolean(user) && favoriteUtil.check({ listFavorites, mediaId: media.id, mediaType });
    const title = media.title || media.name;
    const date = media.release_date || media.first_air_date;
    const runtime = formatRuntime(media.runtime || media.episode_run_time?.[0]);
    const trailer = videos[0];
    const director = media.credits?.crew?.find((c) => c.job === "Director");
    const creators = media.created_by?.map((c) => c.name).join(", ");

    const onFavoriteClick = async () => {
        if (!user) return dispatch(setAuthModalOpen(true));
        if (onRequest) return;
        setOnRequest(true);

        if (isFavorite) {
            const favorite = favoriteUtil.find({ listFavorites, mediaId: media.id, mediaType });
            const favoriteId = favorite?.id || media.favoriteId;
            const { response, err } = await favoriteApi.remove({ favoriteId });
            setOnRequest(false);
            if (err) return toast.error(err.message);
            if (response) {
                dispatch(removeFavorite({ mediaId: media.id, mediaType }));
                toast.success("Removed from favorites");
            }
            return;
        }

        const { response, err } = await favoriteApi.add({
            mediaId: media.id,
            mediaTitle: title,
            mediaType,
            mediaPoster: media.poster_path,
            mediaRate: media.vote_average
        });
        setOnRequest(false);
        if (err) return toast.error(err.message);
        if (response) {
            dispatch(addFavorite(response));
            toast.success("Added to favorites");
        }
    };

    return (
        <>
            <ImageHeader imgPath={tmdbConfigs.backdropPath(media.backdrop_path || media.poster_path)} />
            <Box sx={{ ...uiConfigs.style.mainContent, position: "relative", zIndex: 2 }}>
                <Stack
                    direction={{ xs: "column", md: "row" }}
                    spacing={{ xs: 3, md: 5 }}
                    alignItems={{ xs: "center", md: "flex-end" }}
                    sx={{ marginTop: { xs: "-9rem", md: "-18rem" } }}
                >
                    {/* poster */}
                    <Box sx={{
                        width: { xs: "62%", sm: 260, md: 300, xxl: 380 },
                        flexShrink: 0,
                        aspectRatio: "2 / 3",
                        borderRadius: 4,
                        overflow: "hidden",
                        backgroundColor: "action.hover",
                        boxShadow: "0 30px 60px -20px rgba(0,0,0,.7)",
                        display: "grid",
                        placeItems: "center"
                    }}>
                        {media.poster_path ? (
                            <Box component="img" src={tmdbConfigs.posterPath(media.poster_path)} alt={title}
                                sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                        ) : (
                            <MovieOutlinedIcon sx={{ fontSize: 72, color: "text.disabled" }} />
                        )}
                    </Box>

                    {/* info */}
                    <Stack spacing={2.5} sx={{ width: "100%", color: "text.primary", minWidth: 0 }}>
                        <Box>
                            <Typography
                                variant="h2"
                                component="h1"
                                sx={{ fontSize: { xs: "2rem", sm: "2.6rem", lg: "3.4rem" }, lineHeight: 1.1, letterSpacing: "-0.02em" }}
                            >
                                {title}
                                {date && (
                                    <Box component="span" sx={{ color: "text.secondary", fontWeight: 500, marginLeft: 1.5, fontSize: "0.6em" }}>
                                        ({date.split("-")[0]})
                                    </Box>
                                )}
                            </Typography>
                            {media.tagline && (
                                <Typography color="text.secondary" sx={{ fontStyle: "italic", marginTop: 1 }}>
                                    “{media.tagline}”
                                </Typography>
                            )}
                        </Box>

                        <Stack direction="row" spacing={2.5} alignItems="center" flexWrap="wrap" useFlexGap>
                            <Stack direction="row" spacing={1.25} alignItems="center">
                                <CircularRate value={media.vote_average} />
                                <Box>
                                    <Typography fontWeight={700} lineHeight={1.2}>User score</Typography>
                                    <Typography variant="caption" color="text.secondary">
                                        {media.vote_count?.toLocaleString()} votes
                                    </Typography>
                                </Box>
                            </Stack>
                            {date && <MetaItem icon={<CalendarMonthOutlinedIcon fontSize="small" />}>{dayjs(date).format("D MMM YYYY")}</MetaItem>}
                            {runtime && <MetaItem icon={<AccessTimeRoundedIcon fontSize="small" />}>{runtime}</MetaItem>}
                            {media.number_of_seasons && (
                                <MetaItem icon={<LiveTvOutlinedIcon fontSize="small" />}>
                                    {media.number_of_seasons} season{media.number_of_seasons > 1 ? "s" : ""} · {media.number_of_episodes} episodes
                                </MetaItem>
                            )}
                        </Stack>

                        {media.genres?.length > 0 && (
                            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                                {media.genres.map((genre) => (
                                    <Chip key={genre.id} label={genre.name} variant="outlined" />
                                ))}
                            </Stack>
                        )}

                        {media.overview && (
                            <Typography color="text.secondary" sx={{ lineHeight: 1.75, maxWidth: 860, fontSize: { md: "1.05rem" } }}>
                                {media.overview}
                            </Typography>
                        )}

                        {(director || creators) && (
                            <Typography>
                                <Box component="span" color="text.secondary">{director ? "Director: " : "Created by: "}</Box>
                                <Box component="span" fontWeight={600}>{director?.name || creators}</Box>
                            </Typography>
                        )}

                        <Stack direction="row" spacing={1.5} flexWrap="wrap" useFlexGap>
                            <Button
                                variant="contained"
                                size="large"
                                startIcon={<PlayArrowRoundedIcon />}
                                onClick={() => trailer && setActiveVideo(trailer)}
                                disabled={!trailer}
                            >
                                {trailer ? "Play trailer" : "No trailer available"}
                            </Button>
                            <Tooltip title={user ? "" : "Sign in to save favorites"}>
                                <Button
                                    variant="outlined"
                                    size="large"
                                    color={isFavorite ? "primary" : "inherit"}
                                    startIcon={isFavorite ? <FavoriteRoundedIcon /> : <FavoriteBorderRoundedIcon />}
                                    onClick={onFavoriteClick}
                                    loading={onRequest}
                                    loadingPosition="start"
                                    sx={{ borderColor: isFavorite ? undefined : "divider" }}
                                >
                                    {isFavorite ? "In favorites" : "Add to favorites"}
                                </Button>
                            </Tooltip>
                            <ShareButton title={title} text={media.tagline || media.overview?.slice(0, 120)} />
                        </Stack>
                    </Stack>
                </Stack>

                <Box sx={{
                    display: "grid",
                    gridTemplateColumns: { xs: "1fr", lg: "1.25fr 1fr" },
                    gap: { xs: 2, md: 3 },
                    marginTop: { xs: 5, md: 7 }
                }}>
                    <WatchProviders providers={media.watchProviders} />
                    <MediaFacts media={media} mediaType={mediaType} />
                </Box>

                {media.credits?.cast?.length > 0 && (
                    <Section header="Top cast">
                        <CastSlide casts={media.credits.cast} />
                    </Section>
                )}

                {mediaType === "tv" && media.seasons?.length > 0 && (
                    <Section header="Seasons" subheader={`${media.number_of_seasons} season${media.number_of_seasons === 1 ? "" : "s"} · ${media.number_of_episodes} episodes`}>
                        <SeasonsSlide seasons={media.seasons} />
                    </Section>
                )}

                {videos.length > 0 && (
                    <Section header="Videos" subheader="Trailers, teasers and clips">
                        <VideoGallery videos={videos} onPlay={setActiveVideo} />
                    </Section>
                )}

                {media.images?.backdrops?.length > 0 && (
                    <Section header="Backdrops">
                        <ImageGallery images={media.images.backdrops} variant="backdrop" />
                    </Section>
                )}

                {media.images?.posters?.length > 0 && (
                    <Section header="Posters">
                        <ImageGallery images={media.images.posters} variant="poster" />
                    </Section>
                )}

                <MediaReviews reviews={media.reviews} media={media} mediaType={mediaType} />

                <Section header={media.recommend.length > 0 ? "You may also like" : `Top rated ${mediaType === "tv" ? "series" : "movies"}`}>
                    {media.recommend.length > 0 ? (
                        <MediaSlide medias={media.recommend} mediaType={mediaType} />
                    ) : (
                        <MediaSlide mediaType={mediaType} mediaCategory={tmdbConfigs.mediaCategory.top_rated} />
                    )}
                </Section>
            </Box>
            <TrailerDialog video={activeVideo} onClose={() => setActiveVideo(null)} />
        </>
    );
};

export default MediaDetail;
