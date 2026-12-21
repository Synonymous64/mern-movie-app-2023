import { useEffect, useState } from "react";
import { Box, Dialog, DialogContent, IconButton, Typography, useMediaQuery, useTheme } from "@mui/material";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import { useDispatch, useSelector } from "react-redux";
import { setAuthModalOpen } from "../../redux/features/authModalSlice";
import Logo from "./Logo";
import SigninForm from "./SigninForm";
import SignupForm from "./SignupForm";

const copy = {
    signin: { title: "Welcome back", subtitle: "Sign in to save favorites and write reviews." },
    signup: { title: "Create your account", subtitle: "It's free and takes less than a minute." }
};

const AuthModal = () => {
    const { authModalOpen } = useSelector((state) => state.authModal);
    const dispatch = useDispatch();
    const theme = useTheme();
    const fullScreen = useMediaQuery(theme.breakpoints.down("sm"));
    const [action, setAction] = useState("signin");

    useEffect(() => {
        if (authModalOpen) setAction("signin");
    }, [authModalOpen]);

    const handleClose = () => dispatch(setAuthModalOpen(false));

    return (
        <Dialog open={authModalOpen} onClose={handleClose} fullScreen={fullScreen} maxWidth="xs" fullWidth>
            <IconButton aria-label="Close" onClick={handleClose} sx={{ position: "absolute", top: 12, right: 12 }}>
                <CloseRoundedIcon />
            </IconButton>
            <DialogContent sx={{ padding: { xs: 3, sm: 4.5 }, paddingTop: { xs: 6, sm: 5 } }}>
                <Box sx={{ textAlign: "center", marginBottom: 3 }}>
                    <Logo linked={false} size="lg" />
                    <Typography variant="h5" sx={{ marginTop: 3 }}>{copy[action].title}</Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ marginTop: 0.5 }}>
                        {copy[action].subtitle}
                    </Typography>
                </Box>
                {action === "signin"
                    ? <SigninForm switchAuthState={() => setAction("signup")} />
                    : <SignupForm switchAuthState={() => setAction("signin")} />}
            </DialogContent>
        </Dialog>
    );
};

export default AuthModal;
