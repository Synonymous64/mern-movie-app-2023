import { Box, Typography } from "@mui/material";
import LiveTvOutlinedIcon from "@mui/icons-material/LiveTvOutlined";
import { SwiperSlide } from "swiper/react";
import tmdbConfigs from "../../api/configs/tmdb.configs";
import uiConfigs from "../../configs/ui.configs";
import SwiperRow, { defaultSlideWidth } from "../common/SwiperRow";
import RatingBadge from "../common/RatingBadge";

// Season cards for TV series; "Specials" (season 0) go last.
const SeasonsSlide = ({ seasons }) => {
    const ordered = [...seasons].sort((a, b) => (a.season_number || 999) - (b.season_number || 999));

    return (
        <SwiperRow slideWidth={defaultSlideWidth}>
            {ordered.map((season) => (
                <SwiperSlide key={season.id}>
                    <Box>
                        <Box sx={{
                            position: "relative",
                            aspectRatio: "2 / 3",
                            borderRadius: 3,
                            overflow: "hidden",
                            backgroundColor: "action.hover",
                            display: "grid",
                            placeItems: "center"
                        }}>
                            {season.poster_path ? (
                                <Box component="img" src={tmdbConfigs.posterSmallPath(season.poster_path)} alt={season.name} loading="lazy"
                                    sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                            ) : (
                                <LiveTvOutlinedIcon sx={{ fontSize: 48, color: "text.disabled" }} />
                            )}
                            <RatingBadge value={season.vote_average} sx={{ position: "absolute", top: 8, left: 8 }} />
                        </Box>
                        <Typography fontWeight={600} sx={{ marginTop: 1.25, fontSize: "0.95rem", ...uiConfigs.style.typoLines(1) }}>
                            {season.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            {[season.air_date?.split("-")[0], `${season.episode_count} episode${season.episode_count === 1 ? "" : "s"}`].filter(Boolean).join(" · ")}
                        </Typography>
                    </Box>
                </SwiperSlide>
            ))}
        </SwiperRow>
    );
};

export default SeasonsSlide;
