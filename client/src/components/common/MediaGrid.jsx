import { Box } from "@mui/material";
import MediaItem, { MediaItemSkeleton } from "./MediaItem";

export const gridSx = {
    display: "grid",
    gap: { xs: 1.5, sm: 2, md: 2.5 },
    gridTemplateColumns: {
        xs: "repeat(2, minmax(0, 1fr))",
        sm: "repeat(3, minmax(0, 1fr))",
        md: "repeat(4, minmax(0, 1fr))",
        lg: "repeat(5, minmax(0, 1fr))",
        xl: "repeat(6, minmax(0, 1fr))",
        xxl: "repeat(8, minmax(0, 1fr))"
    }
};

const MediaGrid = ({ medias, mediaType, loading = false, skeletonCount = 10, renderItem }) => (
    <Box sx={gridSx}>
        {medias.map((media, index) => (
            <Box key={`${media.media_type || mediaType}-${media.mediaId || media.id}-${index}`}>
                {renderItem
                    ? renderItem(media)
                    : <MediaItem media={media} mediaType={media.media_type || mediaType} />}
            </Box>
        ))}
        {loading && Array.from({ length: skeletonCount }).map((_, i) => <MediaItemSkeleton key={`s-${i}`} />)}
    </Box>
);

export default MediaGrid;
