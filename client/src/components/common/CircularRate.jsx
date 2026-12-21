import { Box, CircularProgress, Typography } from "@mui/material";
import { rateColor } from "./RatingBadge";

// TMDB-style score ring (0–10 scale).
const CircularRate = ({ value = 0, size = 52 }) => {
    const color = rateColor(value);
    return (
        <Box sx={{
            position: "relative",
            display: "inline-flex",
            borderRadius: "50%",
            backgroundColor: "rgba(10,10,15,0.85)",
            padding: "3px"
        }}>
            <CircularProgress
                variant="determinate"
                value={100}
                size={size}
                thickness={3.5}
                sx={{ color: `${color}33`, position: "absolute" }}
            />
            <CircularProgress
                variant="determinate"
                value={value * 10}
                size={size}
                thickness={3.5}
                sx={{ color, "& circle": { strokeLinecap: "round" } }}
            />
            <Box sx={{ position: "absolute", inset: 0, display: "grid", placeItems: "center" }}>
                <Typography component="span" sx={{ color: "#fff", fontWeight: 800, fontSize: size * 0.3 }}>
                    {value ? Number(value).toFixed(1) : "NR"}
                </Typography>
            </Box>
        </Box>
    );
};

export default CircularRate;
