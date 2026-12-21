import { Avatar, Box, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import { SwiperSlide } from "swiper/react";
import tmdbConfigs from "../../api/configs/tmdb.configs";
import uiConfigs from "../../configs/ui.configs";
import { routesGen } from "../../routes/routes";
import SwiperRow from "../common/SwiperRow";

const CastSlide = ({ casts }) => (
    <SwiperRow slideWidth={{ xs: "30%", sm: "20%", md: "14%", lg: "11%", xl: "9.5%", xxl: "8%" }} navTop="38%">
        {casts.slice(0, 20).map((cast) => (
            <SwiperSlide key={cast.credit_id || cast.id}>
                <Box
                    component={Link}
                    to={routesGen.person(cast.id)}
                    sx={{
                        display: "block",
                        textAlign: "center",
                        "&:hover .cast-avatar": { transform: "scale(1.05)", boxShadow: (t) => `0 0 0 3px ${t.palette.primary.main}` },
                        "&:hover .cast-name": { color: "primary.main" }
                    }}
                >
                    <Avatar
                        className="cast-avatar"
                        src={tmdbConfigs.profilePath(cast.profile_path) || undefined}
                        alt={cast.name}
                        sx={{
                            width: "100%",
                            height: "auto",
                            aspectRatio: "1",
                            fontSize: 28,
                            transition: "transform .3s, box-shadow .3s",
                            backgroundColor: "action.hover",
                            color: "text.secondary"
                        }}
                    >
                        {cast.name?.[0]}
                    </Avatar>
                    <Typography className="cast-name" fontWeight={600} sx={{ marginTop: 1, fontSize: 14, transition: "color .2s", ...uiConfigs.style.typoLines(1, "center") }}>
                        {cast.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ ...uiConfigs.style.typoLines(1, "center") }}>
                        {cast.character || cast.roles?.[0]?.character}
                    </Typography>
                </Box>
            </SwiperSlide>
        ))}
    </SwiperRow>
);

export default CastSlide;
