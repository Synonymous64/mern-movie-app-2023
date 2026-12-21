import { useEffect } from "react";
import { Box, CircularProgress, Toolbar } from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { useDispatch, useSelector } from "react-redux";
import { setAuthModalOpen } from "../../redux/features/authModalSlice";
import EmptyState from "./EmptyState";

const ProtectedPage = ({ children }) => {
    const dispatch = useDispatch();
    const { user, authChecked } = useSelector((state) => state.user);

    useEffect(() => {
        if (authChecked && !user) dispatch(setAuthModalOpen(true));
    }, [user, authChecked, dispatch]);

    if (user) return children;

    return (
        <>
            <Toolbar sx={{ minHeight: { xs: 64, md: 72 } }} />
            {authChecked ? (
                <EmptyState
                    icon={<LockOutlinedIcon />}
                    title="Sign in required"
                    description="You need to be signed in to view this page."
                    action={{ label: "Sign in", onClick: () => dispatch(setAuthModalOpen(true)) }}
                />
            ) : (
                <Box sx={{ display: "grid", placeItems: "center", paddingY: 16 }}>
                    <CircularProgress />
                </Box>
            )}
        </>
    );
};

export default ProtectedPage;
