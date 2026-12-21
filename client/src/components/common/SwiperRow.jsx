import { useState } from "react";
import { Box, IconButton } from "@mui/material";
import { alpha } from "@mui/material/styles";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import { Swiper } from "swiper/react";
import { FreeMode, Mousewheel, Keyboard } from "swiper/modules";
import { negativePagePaddingX, pagePaddingX } from "../../configs/ui.configs";

export const defaultSlideWidth = { xs: "42%", sm: "30%", md: "22%", lg: "18%", xl: "15%", xxl: "11.6%" };

const NavButton = ({ direction, disabled, onClick }) => (
    <IconButton
        aria-label={direction === "prev" ? "Previous" : "Next"}
        onClick={onClick}
        sx={{
            display: { xs: "none", md: "flex" },
            position: "absolute",
            top: "var(--row-nav-top, 40%)",
            [direction === "prev" ? "left" : "right"]: { md: 12, xxl: 20 },
            transform: "translateY(-50%)",
            zIndex: 5,
            width: { md: 44, xxl: 52 },
            height: { md: 44, xxl: 52 },
            color: "text.primary",
            backgroundColor: (t) => alpha(t.palette.background.paper, 0.92),
            backdropFilter: "blur(8px)",
            boxShadow: "0 8px 24px rgba(0,0,0,.35)",
            opacity: disabled ? 0 : 1,
            pointerEvents: disabled ? "none" : "auto",
            transition: "opacity .25s, transform .2s",
            "&:hover": { backgroundColor: "background.paper", transform: "translateY(-50%) scale(1.08)" }
        }}
    >
        {direction === "prev" ? <ChevronLeftRoundedIcon /> : <ChevronRightRoundedIcon />}
    </IconButton>
);

// Horizontally scrolling row that bleeds to the screen edges, with arrow buttons on desktop.
const SwiperRow = ({ children, slideWidth = defaultSlideWidth, spaceBetween = 16, navTop }) => {
    const [swiper, setSwiper] = useState(null);
    const [edges, setEdges] = useState({ start: true, end: false });

    const updateEdges = (s) => setEdges((prev) =>
        prev.start === s.isBeginning && prev.end === s.isEnd ? prev : { start: s.isBeginning, end: s.isEnd }
    );

    const fade = (side) => ({
        content: '""',
        position: "absolute",
        top: 0,
        bottom: 0,
        [side]: 0,
        width: Object.fromEntries(Object.entries(pagePaddingX).map(([k, v]) => [k, `${v * 8}px`])),
        zIndex: 2,
        pointerEvents: "none",
        background: (t) => `linear-gradient(to ${side === "left" ? "right" : "left"}, ${t.palette.background.default}, ${alpha(t.palette.background.default, 0)})`
    });

    return (
        <Box sx={{
            position: "relative",
            marginX: negativePagePaddingX,
            ...(navTop && { "--row-nav-top": navTop }),
            "&::before": { ...fade("left"), opacity: edges.start ? 0 : 1, transition: "opacity .3s" },
            "&::after": { ...fade("right"), opacity: edges.end ? 0 : 1, transition: "opacity .3s" },
            "& .swiper": { paddingX: pagePaddingX },
            "& .swiper-slide": { width: slideWidth, height: "auto" }
        }}>
            <Swiper
                modules={[FreeMode, Mousewheel, Keyboard]}
                slidesPerView="auto"
                spaceBetween={spaceBetween}
                freeMode={{ enabled: true, sticky: false }}
                mousewheel={{ forceToAxis: true }}
                keyboard={{ enabled: true, onlyInViewport: true }}
                grabCursor
                watchOverflow
                onSwiper={(s) => { setSwiper(s); updateEdges(s); }}
                onProgress={updateEdges}
                onResize={updateEdges}
                onSlidesLengthChange={updateEdges}
                style={{ width: "100%" }}
            >
                {children}
            </Swiper>
            <NavButton direction="prev" disabled={edges.start} onClick={() => swiper?.slidePrev()} />
            <NavButton direction="next" disabled={edges.end} onClick={() => swiper?.slideNext()} />
        </Box>
    );
};

export default SwiperRow;
