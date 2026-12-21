import usePageTitle from "../hooks/usePageTitle";
import { useEffect, useRef, useState } from "react";
import { Box, Button, Chip, IconButton, InputAdornment, Stack, TextField } from "@mui/material";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import TravelExploreRoundedIcon from "@mui/icons-material/TravelExploreRounded";
import SearchOffRoundedIcon from "@mui/icons-material/SearchOffRounded";
import { useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import mediaApi from "../api/modules/media.api";
import MediaGrid from "../components/common/MediaGrid";
import PageHeader from "../components/common/PageHeader";
import EmptyState from "../components/common/EmptyState";
import uiConfigs from "../configs/ui.configs";

const mediaTypes = [
    { value: "movie", label: "Movies" },
    { value: "tv", label: "TV Series" },
    { value: "people", label: "People" }
];
const DEBOUNCE_MS = 400;

const MediaSearch = () => {
    usePageTitle("Search");
    const [searchParams, setSearchParams] = useSearchParams();
    const initialType = mediaTypes.some((t) => t.value === searchParams.get("type")) ? searchParams.get("type") : "movie";

    const [input, setInput] = useState(searchParams.get("q") ?? "");
    const [query, setQuery] = useState(input.trim());
    const [mediaType, setMediaType] = useState(initialType);
    const [medias, setMedias] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);
    const [loading, setLoading] = useState(false);
    const inputRef = useRef(null);

    useEffect(() => {
        const focus = () => inputRef.current?.focus();
        window.addEventListener("focus-search", focus);
        return () => window.removeEventListener("focus-search", focus);
    }, []);

    // Debounce typing, and mirror the search in the URL so it's shareable.
    useEffect(() => {
        const timer = setTimeout(() => setQuery(input.trim()), DEBOUNCE_MS);
        return () => clearTimeout(timer);
    }, [input]);

    useEffect(() => {
        const params = {};
        if (query) params.q = query;
        if (mediaType !== "movie") params.type = mediaType;
        setSearchParams(params, { replace: true });
    }, [query, mediaType, setSearchParams]);

    useEffect(() => {
        setPage(1);
        setMedias([]);
        setTotalPages(0);
    }, [query, mediaType]);

    useEffect(() => {
        if (!query) {
            setLoading(false);
            return;
        }
        // Abort stale requests so results never arrive out of order.
        const controller = new AbortController();
        const search = async () => {
            setLoading(true);
            const { response, err } = await mediaApi.search({ mediaType, query, page, signal: controller.signal });
            if (controller.signal.aborted) return;
            setLoading(false);
            if (err) toast.error(err.message);
            if (response) {
                setTotalPages(response.total_pages);
                setMedias((prev) => (page === 1 ? response.results : [...prev, ...response.results]));
            }
        };
        search();
        return () => controller.abort();
    }, [query, mediaType, page]);

    const showEmptyResult = query && !loading && medias.length === 0;

    return (
        <>
            <PageHeader title="Search" subtitle="Find movies, TV series and people" />
            <Box sx={{ ...uiConfigs.style.mainContent }}>
                <Stack spacing={2.5} sx={{ marginTop: 2 }}>
                    <TextField
                        inputRef={inputRef}
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder={`Search ${mediaTypes.find((t) => t.value === mediaType).label.toLowerCase()}…`}
                        autoFocus
                        fullWidth
                        slotProps={{
                            input: {
                                sx: { fontSize: "1.1rem", height: 60, borderRadius: 99, paddingX: 1, backgroundColor: "background.paper" },
                                startAdornment: (
                                    <InputAdornment position="start"><SearchRoundedIcon sx={{ marginLeft: 1 }} /></InputAdornment>
                                ),
                                endAdornment: input && (
                                    <InputAdornment position="end">
                                        <IconButton aria-label="Clear search" onClick={() => { setInput(""); inputRef.current?.focus(); }}>
                                            <CloseRoundedIcon />
                                        </IconButton>
                                    </InputAdornment>
                                )
                            }
                        }}
                    />
                    <Stack direction="row" spacing={1} role="radiogroup" aria-label="Search category">
                        {mediaTypes.map((t) => (
                            <Chip
                                key={t.value}
                                label={t.label}
                                clickable
                                role="radio"
                                aria-checked={mediaType === t.value}
                                color={mediaType === t.value ? "primary" : "default"}
                                variant={mediaType === t.value ? "filled" : "outlined"}
                                onClick={() => setMediaType(t.value)}
                                sx={{ fontWeight: 600, paddingX: 0.5, height: 36, borderRadius: 99 }}
                            />
                        ))}
                    </Stack>

                    <Box sx={{ paddingTop: 1 }}>
                        {!query && (
                            <EmptyState
                                icon={<TravelExploreRoundedIcon />}
                                title="Start typing to search"
                                description="Search across thousands of movies, TV series and the people who make them."
                            />
                        )}
                        {showEmptyResult && (
                            <EmptyState
                                icon={<SearchOffRoundedIcon />}
                                title="No results found"
                                description={`We couldn't find anything matching “${query}”. Try a different spelling or category.`}
                            />
                        )}
                        {query && (
                            <MediaGrid medias={medias} mediaType={mediaType} loading={loading} skeletonCount={page === 1 ? 12 : 6} />
                        )}
                    </Box>

                    {!loading && page < totalPages && medias.length > 0 && (
                        <Box sx={{ display: "flex", justifyContent: "center" }}>
                            <Button variant="outlined" size="large" onClick={() => setPage((p) => p + 1)}>Load more</Button>
                        </Box>
                    )}
                </Stack>
            </Box>
        </>
    );
};

export default MediaSearch;
