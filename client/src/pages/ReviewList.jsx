import usePageTitle from "../hooks/usePageTitle";
import { useEffect, useState } from "react";
import { Box, Button, IconButton, Paper, Skeleton, Stack, Tooltip, Typography } from "@mui/material";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import RateReviewOutlinedIcon from "@mui/icons-material/RateReviewOutlined";
import MovieOutlinedIcon from "@mui/icons-material/MovieOutlined";
import dayjs from "dayjs";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import tmdbConfigs from "../api/configs/tmdb.configs";
import reviewApi from "../api/modules/review.api";
import PageHeader from "../components/common/PageHeader";
import EmptyState from "../components/common/EmptyState";
import uiConfigs from "../configs/ui.configs";
import { routesGen } from "../routes/routes";

const PAGE_SIZE = 8;

const ReviewItem = ({ review, onRemoved }) => {
    const [onRequest, setOnRequest] = useState(false);
    const to = routesGen.mediaDetail(review.mediaType, review.mediaId);

    const onRemove = async () => {
        if (onRequest) return;
        setOnRequest(true);
        const { response, err } = await reviewApi.remove({ reviewId: review.id });
        setOnRequest(false);
        if (err) toast.error(err.message);
        if (response) onRemoved(review.id);
    };

    return (
        <Paper variant="outlined" sx={{ padding: { xs: 2, md: 2.5 }, borderRadius: 3, opacity: onRequest ? 0.5 : 1, transition: "opacity .2s" }}>
            <Stack direction="row" spacing={{ xs: 2, md: 3 }}>
                <Box
                    component={Link}
                    to={to}
                    sx={{
                        width: { xs: 72, md: 96 },
                        flexShrink: 0,
                        aspectRatio: "2 / 3",
                        borderRadius: 2,
                        overflow: "hidden",
                        backgroundColor: "action.hover",
                        display: "grid",
                        placeItems: "center"
                    }}
                >
                    {review.mediaPoster ? (
                        <Box component="img" src={tmdbConfigs.posterSmallPath(review.mediaPoster)} alt={review.mediaTitle} loading="lazy"
                            sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                    ) : (
                        <MovieOutlinedIcon sx={{ color: "text.disabled" }} />
                    )}
                </Box>
                <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                    <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={1}>
                        <Box sx={{ minWidth: 0 }}>
                            <Typography
                                component={Link}
                                to={to}
                                variant="h6"
                                sx={{ display: "block", "&:hover": { color: "primary.main" }, ...uiConfigs.style.typoLines(1) }}
                            >
                                {review.mediaTitle}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                                {review.mediaType === "tv" ? "TV Series" : "Movie"} · {dayjs(review.createdAt).format("D MMM YYYY, HH:mm")}
                            </Typography>
                        </Box>
                        <Tooltip title="Delete review">
                            <IconButton onClick={onRemove} disabled={onRequest} aria-label="Delete review" size="small">
                                <DeleteOutlineRoundedIcon fontSize="small" />
                            </IconButton>
                        </Tooltip>
                    </Stack>
                    <Typography sx={{ marginTop: 1.25, whiteSpace: "pre-line", wordBreak: "break-word", lineHeight: 1.7 }}>
                        {review.content}
                    </Typography>
                </Box>
            </Stack>
        </Paper>
    );
};

const ReviewList = () => {
    usePageTitle("My reviews");
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [visible, setVisible] = useState(PAGE_SIZE);

    useEffect(() => {
        const getReviews = async () => {
            const { response, err } = await reviewApi.getList();
            setLoading(false);
            if (err) toast.error(err.message);
            if (response) setReviews(response);
        };
        getReviews();
    }, []);

    const onRemoved = (id) => {
        setReviews((list) => list.filter((e) => e.id !== id));
        toast.success("Review deleted");
    };

    return (
        <>
            <PageHeader
                title="My reviews"
                subtitle={loading ? "Loading…" : `${reviews.length} ${reviews.length === 1 ? "review" : "reviews"} written`}
            />
            <Box sx={{ ...uiConfigs.style.mainContent, marginTop: 3 }}>
                <Stack spacing={2} sx={{ maxWidth: 1100 }}>
                    {loading && Array.from({ length: 3 }).map((_, i) => (
                        <Skeleton key={i} variant="rounded" height={160} />
                    ))}
                    {!loading && reviews.length === 0 && (
                        <EmptyState
                            icon={<RateReviewOutlinedIcon />}
                            title="No reviews yet"
                            description="Open any movie or series and share what you thought of it."
                            action={{ label: "Find something to review", to: "/" }}
                        />
                    )}
                    {reviews.slice(0, visible).map((item) => (
                        <ReviewItem key={item.id} review={item} onRemoved={onRemoved} />
                    ))}
                    {visible < reviews.length && (
                        <Button onClick={() => setVisible((v) => v + PAGE_SIZE)} sx={{ alignSelf: "center" }} variant="outlined">
                            Load more
                        </Button>
                    )}
                </Stack>
            </Box>
        </>
    );
};

export default ReviewList;
