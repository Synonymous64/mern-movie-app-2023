import { useEffect, useState } from "react";
import { Box, Button, IconButton, Paper, Stack, TextField, Tooltip, Typography } from "@mui/material";
import SendRoundedIcon from "@mui/icons-material/SendRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import RateReviewOutlinedIcon from "@mui/icons-material/RateReviewOutlined";
import { toast } from "react-toastify";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import { useDispatch, useSelector } from "react-redux";
import Section from "../common/Section";
import TextAvatar from "../common/TextAvatar";
import reviewApi from "../../api/modules/review.api";
import { setAuthModalOpen } from "../../redux/features/authModalSlice";

dayjs.extend(relativeTime);

const MAX_LENGTH = 2000;
const PAGE_SIZE = 5;

const ReviewItem = ({ review, onRemoved }) => {
    const { user } = useSelector((state) => state.user);
    const [onRequest, setOnRequest] = useState(false);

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
            <Stack direction="row" spacing={2}>
                <TextAvatar text={review.user?.displayName} />
                <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                    <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={1}>
                        <Box sx={{ minWidth: 0 }}>
                            <Typography fontWeight={700} noWrap>{review.user?.displayName}</Typography>
                            <Tooltip title={dayjs(review.createdAt).format("DD MMM YYYY, HH:mm")}>
                                <Typography variant="caption" color="text.secondary">{dayjs(review.createdAt).fromNow()}</Typography>
                            </Tooltip>
                        </Box>
                        {user && user.id === review.user?.id && (
                            <Tooltip title="Delete review">
                                <IconButton onClick={onRemove} disabled={onRequest} size="small" aria-label="Delete review">
                                    <DeleteOutlineRoundedIcon fontSize="small" />
                                </IconButton>
                            </Tooltip>
                        )}
                    </Stack>
                    <Typography sx={{ marginTop: 1.25, whiteSpace: "pre-line", wordBreak: "break-word", lineHeight: 1.7 }}>
                        {review.content}
                    </Typography>
                </Box>
            </Stack>
        </Paper>
    );
};

const MediaReviews = ({ reviews, media, mediaType }) => {
    const { user } = useSelector((state) => state.user);
    const dispatch = useDispatch();
    const [listReviews, setListReviews] = useState(reviews);
    const [visible, setVisible] = useState(PAGE_SIZE);
    const [onRequest, setOnRequest] = useState(false);
    const [content, setContent] = useState("");

    useEffect(() => {
        setListReviews(reviews);
        setVisible(PAGE_SIZE);
    }, [reviews]);

    const onAddReview = async (e) => {
        e.preventDefault();
        if (onRequest || !content.trim()) return;
        setOnRequest(true);

        const { response, err } = await reviewApi.add({
            content: content.trim(),
            mediaId: media.id,
            mediaType,
            mediaTitle: media.title || media.name,
            mediaPoster: media.poster_path
        });

        setOnRequest(false);
        if (err) toast.error(err.message);
        if (response) {
            toast.success("Review posted");
            setListReviews((list) => [response, ...list]);
            setVisible((v) => v + 1);
            setContent("");
        }
    };

    const onRemoved = (id) => {
        setListReviews((list) => list.filter((e) => e.id !== id));
        toast.success("Review deleted");
    };

    return (
        <Section header={`Reviews`} subheader={`${listReviews.length} ${listReviews.length === 1 ? "review" : "reviews"}`}>
            <Stack spacing={2}>
                {user ? (
                    <Paper component="form" onSubmit={onAddReview} variant="outlined" sx={{ padding: { xs: 2, md: 2.5 }, borderRadius: 3 }}>
                        <Stack direction="row" spacing={2}>
                            <TextAvatar text={user.displayName} />
                            <Stack spacing={1.5} sx={{ flexGrow: 1 }}>
                                <TextField
                                    value={content}
                                    onChange={(e) => setContent(e.target.value.slice(0, MAX_LENGTH))}
                                    multiline
                                    minRows={3}
                                    placeholder={`What did you think of ${media.title || media.name}?`}
                                    fullWidth
                                />
                                <Stack direction="row" alignItems="center" justifyContent="space-between">
                                    <Typography variant="caption" color="text.secondary">{content.length}/{MAX_LENGTH}</Typography>
                                    <Button
                                        type="submit"
                                        variant="contained"
                                        endIcon={<SendRoundedIcon />}
                                        loading={onRequest}
                                        loadingPosition="end"
                                        disabled={!content.trim()}
                                    >
                                        Post review
                                    </Button>
                                </Stack>
                            </Stack>
                        </Stack>
                    </Paper>
                ) : (
                    <Paper variant="outlined" sx={{ padding: 2.5, borderRadius: 3 }}>
                        <Stack direction={{ xs: "column", sm: "row" }} spacing={2} alignItems="center" justifyContent="space-between">
                            <Stack direction="row" spacing={1.5} alignItems="center">
                                <RateReviewOutlinedIcon color="primary" />
                                <Typography>Sign in to share your thoughts about this title.</Typography>
                            </Stack>
                            <Button variant="contained" onClick={() => dispatch(setAuthModalOpen(true))}>Sign in</Button>
                        </Stack>
                    </Paper>
                )}

                {listReviews.length === 0 && (
                    <Typography color="text.secondary" sx={{ paddingY: 2 }}>No reviews yet. Be the first to write one!</Typography>
                )}

                {listReviews.slice(0, visible).map((item) => (
                    <ReviewItem key={item.id} review={item} onRemoved={onRemoved} />
                ))}

                {visible < listReviews.length && (
                    <Button onClick={() => setVisible((v) => v + PAGE_SIZE)} sx={{ alignSelf: "center" }}>
                        Show more reviews
                    </Button>
                )}
            </Stack>
        </Section>
    );
};

export default MediaReviews;
