import { Box, Typography } from "@mui/material";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import { SwiperSlide } from "swiper/react";
import tmdbConfigs from "../../api/configs/tmdb.configs";
import uiConfigs from "../../configs/ui.configs";
import SwiperRow from "../common/SwiperRow";

// Lightweight thumbnails; the YouTube player only loads when one is opened.
const VideoGallery = ({ videos, onPlay }) => (
    <SwiperRow slideWidth={{ xs: "80%", sm: "48%", md: "32%", lg: "24%", xxl: "19%" }} navTop="42%">
        {videos.map((video) => (
            <SwiperSlide key={video.id}>
                <Box
                    component="button"
                    type="button"
                    onClick={() => onPlay(video)}
                    sx={{
                        all: "unset",
                        display: "block",
                        width: "100%",
                        cursor: "pointer",
                        "&:hover .video-thumb img": { transform: "scale(1.05)" },
                        "&:hover .video-play, &:focus-visible .video-play": { transform: "translate(-50%, -50%) scale(1.1)", backgroundColor: "primary.main" },
                        "&:focus-visible .video-thumb": { outline: (t) => `2px solid ${t.palette.primary.main}`, outlineOffset: 2 }
                    }}
                >
                    <Box className="video-thumb" sx={{ position: "relative", aspectRatio: "16 / 9", borderRadius: 3, overflow: "hidden", backgroundColor: "action.hover" }}>
                        <Box
                            component="img"
                            src={tmdbConfigs.youtubeThumbnail(video.key)}
                            alt=""
                            loading="lazy"
                            sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform .5s" }}
                        />
                        <Box sx={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,.6), transparent 60%)" }} />
                        <Box className="video-play" sx={{
                            position: "absolute",
                            top: "50%",
                            left: "50%",
                            transform: "translate(-50%, -50%)",
                            width: 56,
                            height: 56,
                            borderRadius: "50%",
                            display: "grid",
                            placeItems: "center",
                            color: "#fff",
                            backgroundColor: "rgba(0,0,0,.55)",
                            backdropFilter: "blur(4px)",
                            transition: "transform .25s, background-color .25s"
                        }}>
                            <PlayArrowRoundedIcon sx={{ fontSize: 34 }} />
                        </Box>
                        <Typography variant="caption" sx={{ position: "absolute", left: 12, bottom: 8, color: "#fff", fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.6 }}>
                            {video.type}
                        </Typography>
                    </Box>
                    <Typography fontWeight={600} sx={{ marginTop: 1, fontSize: 14, color: "text.primary", ...uiConfigs.style.typoLines(1) }}>
                        {video.name}
                    </Typography>
                </Box>
            </SwiperSlide>
        ))}
    </SwiperRow>
);

export default VideoGallery;
