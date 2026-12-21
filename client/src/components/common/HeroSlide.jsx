import { useEffect, useState } from "react";
import { Box, Button, Chip, Skeleton, Stack, Typography, useTheme } from "@mui/material";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination, Keyboard } from "swiper/modules";
import { toast } from "react-toastify";
import { keyframes } from "@emotion/react";
import uiConfigs from "../../configs/ui.configs";
import { routesGen } from "../../routes/routes";
import tmdbConfigs from "../../api/configs/tmdb.configs";
import genreApi from "../../api/modules/genre.api";
import mediaApi from "../../api/modules/media.api";
import { rateColor } from "./RatingBadge";

const heroZoom = keyframes`
    from { transform: scale(1.08); }
    to { transform: scale(1); }
`;

const heroHeight = { xs: "78vh", sm: "72vh", md: "86vh" };
const heroMaxHeight = { xs: 860, xxl: 1100 };

const HeroSkeleton = () => (
    <Box sx={{ position: "relative", height: heroHeight, minHeight: 480, maxHeight: heroMaxHeight }}>
        <Skeleton variant="rectangular" sx={{ position: "absolute", inset: 0, height: "100%" }} />
        <Box sx={{ position: "absolute", bottom: "18%", left: { xs: 16, md: 64 }, width: { xs: "85%", md: "40%" } }}>
            <Skeleton variant="text" sx={{ fontSize: "3.5rem" }} width="80%" />
            <Skeleton variant="text" width="45%" />
            <Skeleton variant="text" />
            <Skeleton variant="text" width="90%" />
            <Stack direction="row" spacing={2} sx={{ marginTop: 3 }}>
                <Skeleton variant="rounded" width={150} height={48} sx={{ borderRadius: 99 }} />
                <Skeleton variant="rounded" width={140} height={48} sx={{ borderRadius: 99 }} />
            </Stack>
        </Box>
    </Box>
);

const HeroSlide = ({ mediaType, mediaCategory, label = "Trending this week" }) => {
    const theme = useTheme();
    const [medias, setMedias] = useState([]);
    const [genres, setGenres] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let ignore = false;
        const load = async () => {
            setLoading(true);
            const [list, genreList] = await Promise.all([
                mediaApi.getList({ mediaType, mediaCategory, page: 1 }),
                genreApi.getList({ mediaType })
            ]);
            if (ignore) return;
            setLoading(false);
            if (list.response) setMedias(list.response.results.filter((m) => m.backdrop_path).slice(0, 8));
            if (genreList.response) setGenres(genreList.response.genres);
            const err = list.err || genreList.err;
            if (err) toast.error(err.message, { toastId: "hero-error" });
        };
        load();
        return () => { ignore = true; };
    }, [mediaType, mediaCategory]);

    if (loading) return <HeroSkeleton />;
    if (!medias.length) return <Box sx={{ height: 96 }} />;

    const genreName = (id) => genres.find((g) => g.id === id)?.name;

    return (
        <Box sx={{
            position: "relative",
            "& .swiper-pagination": {
                bottom: { xs: "24px !important", md: "120px !important" },
                textAlign: { xs: "center", md: "left" },
                paddingLeft: { md: "64px", lg: "96px", xxl: "128px" }
            },
            "& .swiper-pagination-bullet": { width: 8, height: 8, opacity: 0.5, transition: "all .3s" },
            "& .swiper-pagination-bullet-active": { width: 28, borderRadius: 4, opacity: 1 }
        }}>
            <Swiper
                modules={[Autoplay, EffectFade, Pagination, Keyboard]}
                effect="fade"
                fadeEffect={{ crossFade: true }}
                loop={medias.length > 1}
                speed={900}
                autoplay={{ delay: 7000, disableOnInteraction: false, pauseOnMouseEnter: true }}
                pagination={{ clickable: true }}
                keyboard={{ enabled: true, onlyInViewport: true }}
                style={{ width: "100%" }}
            >
                {medias.map((media) => {
                    const title = media.title || media.name;
                    const year = tmdbConfigs.releaseYear(media);
                    return (
                        <SwiperSlide key={media.id}>
                            <Box sx={{ position: "relative", height: heroHeight, minHeight: 480, maxHeight: heroMaxHeight, overflow: "hidden" }}>
                                <Box
                                    component="img"
                                    src={tmdbConfigs.backdropPath(media.backdrop_path)}
                                    alt=""
                                    sx={{
                                        position: "absolute",
                                        inset: 0,
                                        width: "100%",
                                        height: "100%",
                                        objectFit: "cover",
                                        objectPosition: "center top",
                                        ".swiper-slide-active &": { animation: `${heroZoom} 9s ease-out forwards` }
                                    }}
                                />
                                <Box sx={{ position: "absolute", inset: 0, ...uiConfigs.style.horizontalGradientBgImage[theme.palette.mode] }} />
                                <Box sx={{ position: "absolute", inset: 0, ...uiConfigs.style.gradientBgImage[theme.palette.mode] }} />

                                <Box sx={{
                                    position: "absolute",
                                    inset: 0,
                                    display: "flex",
                                    alignItems: "flex-end",
                                    paddingX: { xs: 2, sm: 4, md: 8, lg: 12, xxl: 16 },
                                    paddingBottom: { xs: 9, md: 22 }
                                }}>
                                    <Stack spacing={2.5} sx={{ maxWidth: { xs: "100%", md: 620, xxl: 820 }, color: "text.primary" }}>
                                        <Chip
                                            label={label}
                                            size="small"
                                            color="primary"
                                            sx={{ alignSelf: "flex-start", fontWeight: 700, letterSpacing: 0.4 }}
                                        />
                                        <Typography
                                            variant="h2"
                                            component="h1"
                                            sx={{
                                                fontSize: { xs: "2.2rem", sm: "3rem", lg: "4rem", xxl: "4.6rem" },
                                                lineHeight: 1.05,
                                                letterSpacing: "-0.02em",
                                                textShadow: theme.palette.mode === "dark" ? "0 4px 30px rgba(0,0,0,.5)" : "none",
                                                ...uiConfigs.style.typoLines(2)
                                            }}
                                        >
                                            {title}
                                        </Typography>

                                        <Stack direction="row" spacing={1.25} alignItems="center" flexWrap="wrap" useFlexGap>
                                            {media.vote_average > 0 && (
                                                <Stack direction="row" spacing={0.5} alignItems="center">
                                                    <StarRoundedIcon sx={{ color: rateColor(media.vote_average), fontSize: 22 }} />
                                                    <Typography fontWeight={700}>{media.vote_average.toFixed(1)}</Typography>
                                                </Stack>
                                            )}
                                            {year && <Typography color="text.secondary" fontWeight={500}>{year}</Typography>}
                                            {media.genre_ids?.slice(0, 3).map((id) => genreName(id) && (
                                                <Chip
                                                    key={id}
                                                    label={genreName(id)}
                                                    size="small"
                                                    variant="outlined"
                                                    sx={{ borderColor: "divider", backdropFilter: "blur(4px)" }}
                                                />
                                            ))}
                                        </Stack>

                                        <Typography
                                            color="text.secondary"
                                            sx={{ fontSize: { xs: "0.95rem", md: "1.05rem" }, lineHeight: 1.6, ...uiConfigs.style.typoLines(3) }}
                                        >
                                            {media.overview}
                                        </Typography>

                                        <Stack direction="row" spacing={1.5} sx={{ paddingTop: 1 }}>
                                            <Button
                                                variant="contained"
                                                size="large"
                                                startIcon={<PlayArrowRoundedIcon />}
                                                component={Link}
                                                to={routesGen.mediaDetail(mediaType, media.id)}
                                            >
                                                Watch trailer
                                            </Button>
                                            <Button
                                                variant="outlined"
                                                size="large"
                                                color="inherit"
                                                startIcon={<InfoOutlinedIcon />}
                                                component={Link}
                                                to={routesGen.mediaDetail(mediaType, media.id)}
                                                sx={{ borderColor: "divider", backdropFilter: "blur(6px)", backgroundColor: "action.hover" }}
                                            >
                                                More info
                                            </Button>
                                        </Stack>
                                    </Stack>
                                </Box>
                            </Box>
                        </SwiperSlide>
                    );
                })}
            </Swiper>
        </Box>
    );
};

export default HeroSlide;
