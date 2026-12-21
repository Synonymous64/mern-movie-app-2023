import usePageTitle from "../hooks/usePageTitle";
import { useEffect, useState } from "react";
import { Box, Button, IconButton, Tooltip } from "@mui/material";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import FavoriteBorderRoundedIcon from "@mui/icons-material/FavoriteBorderRounded";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import MediaItem from "../components/common/MediaItem";
import MediaGrid from "../components/common/MediaGrid";
import PageHeader from "../components/common/PageHeader";
import EmptyState from "../components/common/EmptyState";
import uiConfigs from "../configs/ui.configs";
import favoriteApi from "../api/modules/favorite.api";
import { removeFavorite, setListFavorites } from "../redux/features/userSlice";

const PAGE_SIZE = 18;

const FavoriteItem = ({ media, onRemoved }) => {
    const [onRequest, setOnRequest] = useState(false);

    const onRemove = async (e) => {
        e.preventDefault();
        if (onRequest) return;
        setOnRequest(true);
        const { response, err } = await favoriteApi.remove({ favoriteId: media.id });
        setOnRequest(false);
        if (err) toast.error(err.message);
        if (response) onRemoved(media);
    };

    return (
        <Box sx={{ position: "relative", opacity: onRequest ? 0.5 : 1, transition: "opacity .2s", "&:hover .fav-remove": { opacity: 1 } }}>
            <MediaItem media={media} mediaType={media.mediaType} />
            <Tooltip title="Remove from favorites">
                <IconButton
                    className="fav-remove"
                    aria-label={`Remove ${media.mediaTitle} from favorites`}
                    onClick={onRemove}
                    disabled={onRequest}
                    size="small"
                    sx={{
                        position: "absolute",
                        top: 8,
                        right: 8,
                        zIndex: 2,
                        color: "#fff",
                        opacity: { xs: 1, md: 0 },
                        backgroundColor: "rgba(10,10,15,.75)",
                        backdropFilter: "blur(6px)",
                        "&:hover": { backgroundColor: "primary.main" }
                    }}
                >
                    <DeleteOutlineRoundedIcon fontSize="small" />
                </IconButton>
            </Tooltip>
        </Box>
    );
};

const FavoriteList = () => {
    usePageTitle("Favorites");
    const dispatch = useDispatch();
    const [medias, setMedias] = useState([]);
    const [loading, setLoading] = useState(true);
    const [visible, setVisible] = useState(PAGE_SIZE);

    useEffect(() => {
        const getFavorites = async () => {
            const { response, err } = await favoriteApi.getList();
            setLoading(false);
            if (err) toast.error(err.message);
            if (response) {
                setMedias(response);
                dispatch(setListFavorites(response));
            }
        };
        getFavorites();
    }, [dispatch]);

    const onRemoved = (media) => {
        setMedias((list) => list.filter((e) => e.id !== media.id));
        dispatch(removeFavorite({ mediaId: media.mediaId, mediaType: media.mediaType }));
        toast.success("Removed from favorites");
    };

    return (
        <>
            <PageHeader
                title="Your favorites"
                subtitle={loading ? "Loading…" : `${medias.length} saved ${medias.length === 1 ? "title" : "titles"}`}
            />
            <Box sx={{ ...uiConfigs.style.mainContent, marginTop: 3 }}>
                {!loading && medias.length === 0 ? (
                    <EmptyState
                        icon={<FavoriteBorderRoundedIcon />}
                        title="No favorites yet"
                        description="Tap “Add to favorites” on any movie or series to keep it here."
                        action={{ label: "Browse movies", to: "/movie" }}
                    />
                ) : (
                    <MediaGrid
                        medias={medias.slice(0, visible)}
                        loading={loading}
                        renderItem={(media) => <FavoriteItem media={media} onRemoved={onRemoved} />}
                    />
                )}
                {visible < medias.length && (
                    <Box sx={{ display: "flex", justifyContent: "center", marginTop: 4 }}>
                        <Button variant="outlined" size="large" onClick={() => setVisible((v) => v + PAGE_SIZE)}>Load more</Button>
                    </Box>
                )}
            </Box>
        </>
    );
};

export default FavoriteList;
