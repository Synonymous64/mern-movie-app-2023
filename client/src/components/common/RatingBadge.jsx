import { Box } from "@mui/material";
import StarRoundedIcon from "@mui/icons-material/StarRounded";

export const rateColor = (value) => {
    if (value >= 7) return "#21d07a";
    if (value >= 5) return "#ffc247";
    return "#ff5c5c";
};

// Compact "★ 7.8" pill used on posters.
const RatingBadge = ({ value, sx }) => {
    if (!value) return null;
    return (
        <Box sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: 0.25,
            paddingX: 0.9,
            paddingY: 0.35,
            borderRadius: "8px",
            fontSize: 12.5,
            fontWeight: 700,
            color: "#fff",
            backgroundColor: "rgba(10,10,15,0.72)",
            backdropFilter: "blur(6px)",
            ...sx
        }}>
            <StarRoundedIcon sx={{ fontSize: 15, color: rateColor(value) }} />
            {Number(value).toFixed(1)}
        </Box>
    );
};

export default RatingBadge;
