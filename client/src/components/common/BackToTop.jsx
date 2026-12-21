import { Fab, Tooltip, Zoom, useScrollTrigger } from "@mui/material";
import KeyboardArrowUpRoundedIcon from "@mui/icons-material/KeyboardArrowUpRounded";

const BackToTop = () => {
    const show = useScrollTrigger({ disableHysteresis: true, threshold: 900 });

    return (
        <Zoom in={show}>
            <Tooltip title="Back to top" placement="left">
                <Fab
                    color="primary"
                    size="medium"
                    aria-label="Back to top"
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    sx={{ position: "fixed", right: { xs: 16, md: 32 }, bottom: { xs: 16, md: 32 }, zIndex: (t) => t.zIndex.speedDial }}
                >
                    <KeyboardArrowUpRoundedIcon />
                </Fab>
            </Tooltip>
        </Zoom>
    );
};

export default BackToTop;
