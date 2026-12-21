import { useEffect, useState } from "react";
import { Box, Button, Chip, MenuItem, Stack, TextField, Typography } from "@mui/material";
import TuneRoundedIcon from "@mui/icons-material/TuneRounded";
import { useDispatch } from "react-redux";
import { useParams, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import tmdbConfigs from "../api/configs/tmdb.configs";
import mediaApi from "../api/modules/media.api";
import genreApi from "../api/modules/genre.api";
import uiConfigs from "../configs/ui.configs";
import HeroSlide from "../components/common/HeroSlide";
import MediaGrid from "../components/common/MediaGrid";
import { setAppState } from "../redux/features/appStateSlice";
import usePageTitle from "../hooks/usePageTitle";
import NotFound from "./NotFound";

const titles = { movie: "Movies", tv: "TV Series" };
const sorts = [
    { value: "popular", label: "Most popular" },
    { value: "top_rated", label: "Highest rated" },
    { value: "newest", label: "Newest" }
];

const pillSx = { fontWeight: 600, paddingX: 0.5, height: 36, borderRadius: 99, flexShrink: 0 };

const MediaList = () => {
    const { mediaType } = useParams();
    const [searchParams, setSearchParams] = useSearchParams();
    const dispatch = useDispatch();

    const categories = tmdbConfigs.categories[mediaType] ?? [];
    usePageTitle(titles[mediaType]);

    const requested = searchParams.get("category");
    const category = categories.some((c) => c.value === requested) ? requested : categories[0]?.value;
    const genre = /^\d+$/.test(searchParams.get("genre") ?? "") ? searchParams.get("genre") : null;
    const sort = sorts.some((s) => s.value === searchParams.get("sort")) ? searchParams.get("sort") : "popular";

    const [genres, setGenres] = useState([]);
    const [medias, setMedias] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (tmdbConfigs.isMediaType(mediaType)) dispatch(setAppState(mediaType));
    }, [mediaType, dispatch]);

    useEffect(() => {
        if (!tmdbConfigs.isMediaType(mediaType)) return;
        let ignore = false;
        genreApi.getList({ mediaType }).then(({ response }) => {
            if (!ignore && response) setGenres(response.genres);
        });
        return () => { ignore = true; };
    }, [mediaType]);

    // Reset paging whenever the filters change.
    useEffect(() => {
        setMedias([]);
        setPage(1);
    }, [mediaType, category, genre, sort]);

    useEffect(() => {
        if (!category) return;
        let ignore = false;
        const getMedias = async () => {
            setLoading(true);
            const { response, err } = genre
                ? await mediaApi.discover({ mediaType, genre, sort, page })
                : await mediaApi.getList({ mediaType, mediaCategory: category, page });
            if (ignore) return;
            setLoading(false);
            if (err) toast.error(err.message);
            if (response) {
                setTotalPages(Math.min(response.total_pages, 500));
                setMedias((prev) => {
                    const list = page === 1 ? response.results : [...prev, ...response.results];
                    // TMDB pages can overlap as rankings shift; de-duplicate by id.
                    return list.filter((m, i, arr) => arr.findIndex((x) => x.id === m.id) === i);
                });
            }
        };
        getMedias();
        return () => { ignore = true; };
    }, [mediaType, category, genre, sort, page]);

    if (!tmdbConfigs.isMediaType(mediaType)) return <NotFound />;

    const updateParams = (next) => {
        const params = Object.fromEntries(Object.entries(next).filter(([, v]) => v));
        setSearchParams(params, { replace: true });
    };

    const onCategoryChange = (value) => updateParams({ category: value === categories[0].value ? null : value });
    const onGenreChange = (id) => updateParams({ genre: id === genre ? null : id, sort: id && id !== genre ? sort : null });
    const onSortChange = (value) => updateParams({ genre, sort: value === "popular" ? null : value });

    const genreName = genres.find((g) => String(g.id) === genre)?.name;
    const heading = genreName ? `${genreName} ${mediaType === "tv" ? "series" : "movies"}` : titles[mediaType];

    return (
        <>
            <HeroSlide
                mediaType={mediaType}
                mediaCategory={category}
                label={categories.find((c) => c.value === category)?.label}
            />
            <Box sx={{ ...uiConfigs.style.mainContent, position: "relative", zIndex: 2, marginTop: { md: -6 } }}>
                <Stack
                    direction={{ xs: "column", md: "row" }}
                    spacing={2}
                    alignItems={{ xs: "flex-start", md: "center" }}
                    justifyContent="space-between"
                    sx={{ marginBottom: 2 }}
                >
                    <Typography variant="h4" component="h2" sx={{ fontSize: { xs: "1.7rem", md: "2.1rem" } }}>
                        {heading}
                    </Typography>
                    {genre ? (
                        <TextField
                            select
                            size="small"
                            label="Sort by"
                            value={sort}
                            onChange={(e) => onSortChange(e.target.value)}
                            sx={{ minWidth: 200 }}
                        >
                            {sorts.map((s) => <MenuItem key={s.value} value={s.value}>{s.label}</MenuItem>)}
                        </TextField>
                    ) : (
                        <Stack direction="row" spacing={1} sx={{ overflowX: "auto", maxWidth: "100%", paddingBottom: 0.5 }}>
                            {categories.map((c) => (
                                <Chip
                                    key={c.value}
                                    label={c.label}
                                    clickable
                                    color={c.value === category ? "primary" : "default"}
                                    variant={c.value === category ? "filled" : "outlined"}
                                    onClick={() => onCategoryChange(c.value)}
                                    sx={pillSx}
                                />
                            ))}
                        </Stack>
                    )}
                </Stack>

                {genres.length > 0 && (
                    <Stack
                        direction="row"
                        spacing={1}
                        alignItems="center"
                        sx={{ overflowX: "auto", paddingBottom: 1, marginBottom: 3, scrollbarWidth: "thin" }}
                    >
                        <TuneRoundedIcon sx={{ color: "text.secondary", flexShrink: 0, marginRight: 0.5 }} />
                        <Chip
                            label="All genres"
                            clickable
                            size="small"
                            color={!genre ? "secondary" : "default"}
                            variant={!genre ? "filled" : "outlined"}
                            onClick={() => onGenreChange(null)}
                            sx={{ ...pillSx, height: 32 }}
                        />
                        {genres.map((g) => (
                            <Chip
                                key={g.id}
                                label={g.name}
                                clickable
                                size="small"
                                color={String(g.id) === genre ? "secondary" : "default"}
                                variant={String(g.id) === genre ? "filled" : "outlined"}
                                onClick={() => onGenreChange(String(g.id))}
                                sx={{ ...pillSx, height: 32 }}
                            />
                        ))}
                    </Stack>
                )}

                <MediaGrid medias={medias} mediaType={mediaType} loading={loading} skeletonCount={page === 1 ? 16 : 8} />

                {!loading && medias.length === 0 && (
                    <Typography color="text.secondary" sx={{ paddingY: 6, textAlign: "center" }}>
                        Nothing here yet. Try another genre.
                    </Typography>
                )}

                {!loading && page < totalPages && medias.length > 0 && (
                    <Box sx={{ display: "flex", justifyContent: "center", marginTop: 5 }}>
                        <Button variant="outlined" size="large" onClick={() => setPage((p) => p + 1)}>
                            Load more
                        </Button>
                    </Box>
                )}
            </Box>
        </>
    );
};

export default MediaList;
