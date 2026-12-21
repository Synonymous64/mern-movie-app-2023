import { Fade, LinearProgress } from "@mui/material";
import { useSelector } from "react-redux";

// Thin progress bar pinned to the top of the viewport while pages load data.
const GlobalLoading = () => {
    const { globalLoading } = useSelector((state) => state.globalLoading);

    return (
        <Fade in={globalLoading} unmountOnExit timeout={{ enter: 150, exit: 500 }}>
            <LinearProgress
                color="primary"
                sx={{ position: "fixed", top: 0, left: 0, right: 0, height: 3, zIndex: (t) => t.zIndex.appBar + 10 }}
            />
        </Fade>
    );
};

export default GlobalLoading;
