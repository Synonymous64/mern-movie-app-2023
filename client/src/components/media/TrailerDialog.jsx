import { Box, Dialog, IconButton } from "@mui/material";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import tmdbConfigs from "../../api/configs/tmdb.configs";

const TrailerDialog = ({ video, onClose }) => (
    <Dialog
        open={Boolean(video)}
        onClose={onClose}
        maxWidth="lg"
        fullWidth
        slotProps={{ paper: { sx: { backgroundColor: "#000", overflow: "visible", borderRadius: 3 } } }}
    >
        <IconButton
            aria-label="Close video"
            onClick={onClose}
            sx={{ position: "absolute", top: -48, right: 0, color: "#fff" }}
        >
            <CloseRoundedIcon />
        </IconButton>
        {video && (
            <Box sx={{ aspectRatio: "16 / 9", width: "100%", borderRadius: 3, overflow: "hidden" }}>
                <iframe
                    src={tmdbConfigs.youtubeEmbed(video.key)}
                    title={video.name}
                    width="100%"
                    height="100%"
                    style={{ border: 0, display: "block" }}
                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                />
            </Box>
        )}
    </Dialog>
);

export default TrailerDialog;
