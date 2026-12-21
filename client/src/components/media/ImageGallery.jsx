import { useState } from "react";
import { Box, Dialog, IconButton } from "@mui/material";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import { SwiperSlide } from "swiper/react";
import tmdbConfigs from "../../api/configs/tmdb.configs";
import SwiperRow from "../common/SwiperRow";

const variants = {
    backdrop: {
        slideWidth: { xs: "85%", sm: "55%", md: "40%", lg: "32%", xl: "24%", xxl: "19%" },
        ratio: "16 / 9",
        thumb: tmdbConfigs.backdropMediumPath
    },
    poster: {
        slideWidth: { xs: "42%", sm: "28%", md: "20%", lg: "15%", xl: "12.5%", xxl: "10%" },
        ratio: "2 / 3",
        thumb: tmdbConfigs.posterSmallPath
    }
};

// Row of backdrops or posters; click one to view it full size.
const ImageGallery = ({ images, variant = "backdrop", limit = 16 }) => {
    const [open, setOpen] = useState(null);
    const config = variants[variant];

    return (
        <>
            <SwiperRow slideWidth={config.slideWidth} navTop="50%">
                {images.slice(0, limit).map((image) => (
                    <SwiperSlide key={image.file_path}>
                        <Box
                            component="button"
                            type="button"
                            onClick={() => setOpen(image)}
                            aria-label="View image"
                            sx={{
                                all: "unset",
                                display: "block",
                                width: "100%",
                                aspectRatio: config.ratio,
                                borderRadius: 3,
                                overflow: "hidden",
                                cursor: "zoom-in",
                                backgroundColor: "action.hover",
                                "& img": { transition: "transform .5s" },
                                "&:hover img": { transform: "scale(1.05)" },
                                "&:focus-visible": { outline: (t) => `2px solid ${t.palette.primary.main}`, outlineOffset: 2 }
                            }}
                        >
                            <Box component="img" src={config.thumb(image.file_path)} alt="" loading="lazy"
                                sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                        </Box>
                    </SwiperSlide>
                ))}
            </SwiperRow>
            <Dialog
                open={Boolean(open)}
                onClose={() => setOpen(null)}
                maxWidth="lg"
                slotProps={{ paper: { sx: { backgroundColor: "transparent", boxShadow: "none", overflow: "visible" } } }}
            >
                <IconButton aria-label="Close" onClick={() => setOpen(null)} sx={{ position: "absolute", top: -48, right: 0, color: "#fff" }}>
                    <CloseRoundedIcon />
                </IconButton>
                {open && (
                    <Box component="img" src={tmdbConfigs.backdropPath(open.file_path)} alt=""
                        sx={{ display: "block", maxWidth: "100%", maxHeight: "85vh", borderRadius: 3 }} />
                )}
            </Dialog>
        </>
    );
};

export default ImageGallery;
