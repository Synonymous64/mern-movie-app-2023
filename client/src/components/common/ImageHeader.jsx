import { Box, useTheme } from "@mui/material";
import uiConfigs from "../../configs/ui.configs";

// Full-bleed backdrop behind the media detail header.
const ImageHeader = ({ imgPath }) => {
    const theme = useTheme();
    return (
        <Box sx={{
            position: "relative",
            height: { xs: "52vh", md: "70vh" },
            minHeight: 340,
            maxHeight: 720,
            overflow: "hidden",
            backgroundColor: "action.hover"
        }}>
            {imgPath && (
                <Box
                    component="img"
                    src={imgPath}
                    alt=""
                    sx={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top", display: "block" }}
                />
            )}
            <Box sx={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,.45), transparent 30%)" }} />
            <Box sx={{ position: "absolute", inset: 0, ...uiConfigs.style.gradientBgImage[theme.palette.mode] }} />
        </Box>
    );
};

export default ImageHeader;
