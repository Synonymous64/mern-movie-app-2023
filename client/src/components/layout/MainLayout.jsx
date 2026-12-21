import { useEffect } from "react";
import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import GlobalLoading from "../common/GlobalLoading";
import Footer from "../common/Footer";
import Topbar from "../common/Topbar";
import AuthModal from "../common/AuthModal";
import ScrollToTop from "../common/ScrollToTop";
import BackToTop from "../common/BackToTop";
import userApi from "../../api/modules/user.api";
import favoriteApi from "../../api/modules/favorite.api";
import { TOKEN_KEY } from "../../api/client/client";
import { setAuthChecked, setListFavorites, setUser } from "../../redux/features/userSlice";

const MainLayout = () => {
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.user);

    // Restore the session from a saved token.
    useEffect(() => {
        if (!localStorage.getItem(TOKEN_KEY)) return;
        const authUser = async () => {
            const { response, err } = await userApi.getInfo();
            if (response) dispatch(setUser(response));
            // Only drop the token if the server rejected it, not on network errors.
            else if (err?.status === 401) dispatch(setUser(null));
            else dispatch(setAuthChecked());
        };
        authUser();
    }, [dispatch]);

    useEffect(() => {
        if (!user) {
            dispatch(setListFavorites([]));
            return;
        }
        const getFavorites = async () => {
            const { response } = await favoriteApi.getList();
            if (response) dispatch(setListFavorites(response));
        };
        getFavorites();
    }, [user, dispatch]);

    return (
        <>
            <ScrollToTop />
            <GlobalLoading />
            <AuthModal />
            <Topbar />
            <Box component="main" sx={{ minHeight: "100vh", overflow: "hidden" }}>
                <Outlet />
            </Box>
            <Footer />
            <BackToTop />
        </>
    );
};

export default MainLayout;
