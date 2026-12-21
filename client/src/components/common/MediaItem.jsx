import { Box, Skeleton, Typography } from "@mui/material";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import MovieOutlinedIcon from "@mui/icons-material/MovieOutlined";
import PersonOutlineRoundedIcon from "@mui/icons-material/PersonOutlineRounded";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import tmdbConfigs from "../../api/configs/tmdb.configs";
import uiConfigs from "../../configs/ui.configs";
import { routesGen } from "../../routes/routes";
import favoriteUtil from "../../utils/favorite.util";
import RatingBadge from "./RatingBadge";

const typeLabel = { movie: "Movie", tv: "TV Series" };

export const MediaItemSkeleton = () => (
    <Box>
        <Skeleton variant="rounded" sx={{ width: "100%", height: "auto", aspectRatio: "2 / 3" }} />
        <Skeleton width="80%" sx={{ marginTop: 1 }} />
        <Skeleton width="40%" />
    </Box>
);

const MediaItem = ({ media, mediaType }) => {
    const { listFavorites } = useSelector((state) => state.user);

    const isPerson = mediaType === "people" || mediaType === "person";
    const id = media.mediaId || media.id;
    const title = media.title || media.name || media.mediaTitle;
    const poster = isPerson
        ? tmdbConfigs.posterSmallPath(media.profile_path)
        : tmdbConfigs.posterSmallPath(media.poster_path || media.mediaPoster);
    const year = tmdbConfigs.releaseYear(media);
    const rate = media.vote_average ?? media.mediaRate;
    const isFavorite = !isPerson && favoriteUtil.check({ listFavorites, mediaId: id, mediaType });

    const subtitle = isPerson
        ? media.character || media.known_for_department
        : [year, typeLabel[mediaType]].filter(Boolean).join(" · ");

    return (
        <Box
            component={Link}
            to={isPerson ? routesGen.person(id) : routesGen.mediaDetail(mediaType, id)}
            sx={{
                display: "block",
                outline: "none",
                "&:hover .media-poster, &:focus-visible .media-poster": {
                    transform: "translateY(-4px)",
                    boxShadow: (t) => `0 18px 40px -16px ${t.palette.mode === "dark" ? "#000" : "rgba(0,0,0,.45)"}`
                },
                "&:focus-visible .media-poster": { outline: (t) => `2px solid ${t.palette.primary.main}`, outlineOffset: 2 },
                "&:hover .media-img": { transform: "scale(1.06)" },
                "&:hover .media-overlay": { opacity: 1 },
                "&:hover .media-title": { color: "primary.main" }
            }}
        >
            <Box
                className="media-poster"
                sx={{
                    position: "relative",
                    aspectRatio: "2 / 3",
                    borderRadius: 3,
                    overflow: "hidden",
                    backgroundColor: "action.hover",
                    transition: "transform .3s ease, box-shadow .3s ease"
                }}
            >
                {poster ? (
                    <Box
                        component="img"
                        className="media-img"
                        src={poster}
                        alt={title}
                        loading="lazy"
                        decoding="async"
                        sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform .5s ease" }}
                    />
                ) : (
                    <Box sx={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", color: "text.disabled" }}>
                        {isPerson ? <PersonOutlineRoundedIcon sx={{ fontSize: 56 }} /> : <MovieOutlinedIcon sx={{ fontSize: 56 }} />}
                    </Box>
                )}

                {!isPerson && (
                    <>
                        <Box
                            className="media-overlay"
                            sx={{
                                position: "absolute",
                                inset: 0,
                                opacity: 0,
                                transition: "opacity .3s ease",
                                display: { xs: "none", md: "grid" },
                                placeItems: "center",
                                background: "linear-gradient(to top, rgba(0,0,0,.75), rgba(0,0,0,.1))"
                            }}
                        >
                            <Box sx={{
                                width: 54,
                                height: 54,
                                borderRadius: "50%",
                                display: "grid",
                                placeItems: "center",
                                color: "#fff",
                                backgroundColor: "primary.main",
                                boxShadow: "0 8px 24px rgba(0,0,0,.4)"
                            }}>
                                <PlayArrowRoundedIcon sx={{ fontSize: 32 }} />
                            </Box>
                        </Box>
                        <RatingBadge value={rate} sx={{ position: "absolute", top: 8, left: 8 }} />
                        {isFavorite && (
                            <Box sx={{
                                position: "absolute",
                                top: 8,
                                right: 8,
                                width: 30,
                                height: 30,
                                borderRadius: "50%",
                                display: "grid",
                                placeItems: "center",
                                backgroundColor: "rgba(10,10,15,0.72)",
                                backdropFilter: "blur(6px)"
                            }}>
                                <FavoriteRoundedIcon sx={{ fontSize: 17, color: "primary.main" }} />
                            </Box>
                        )}
                    </>
                )}
            </Box>

            <Typography
                className="media-title"
                fontWeight={600}
                sx={{ marginTop: 1.25, fontSize: "0.95rem", transition: "color .2s", ...uiConfigs.style.typoLines(1) }}
                title={title}
            >
                {title}
            </Typography>
            {subtitle && (
                <Typography variant="caption" color="text.secondary" sx={{ ...uiConfigs.style.typoLines(1) }}>
                    {subtitle}
                </Typography>
            )}
        </Box>
    );
};

export default MediaItem;
