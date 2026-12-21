import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { AppBar, Box, Button, IconButton, Stack, Toolbar, Tooltip, useScrollTrigger } from "@mui/material";
import { alpha } from "@mui/material/styles";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import menuConfigs from "../../configs/menu.configs";
import { themeModes } from "../../configs/theme.configs";
import { setAuthModalOpen } from "../../redux/features/authModalSlice";
import { toggleThemeMode } from "../../redux/features/themeModeSlice";
import Logo from "./Logo";
import UserMenu from "./UserMenu";
import Sidebar from "./Sidebar";

const isActive = (appState, state) => appState === state || appState?.startsWith(`${state}.`);

const Topbar = () => {
    const { user } = useSelector((state) => state.user);
    const { appState } = useSelector((state) => state.appState);
    const { themeMode } = useSelector((state) => state.themeMode);
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const scrolled = useScrollTrigger({ disableHysteresis: true, threshold: 40 });

    // Press "/" anywhere (outside a text field) to jump to search.
    useEffect(() => {
        const onKeyDown = (e) => {
            if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey) return;
            const el = e.target;
            if (el.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName)) return;
            e.preventDefault();
            navigate("/search");
            window.dispatchEvent(new Event("focus-search"));
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [navigate]);

    return (
        <>
            <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
            <AppBar
                elevation={0}
                position="fixed"
                sx={{
                    color: "text.primary",
                    transition: "background-color .3s, backdrop-filter .3s, box-shadow .3s",
                    backgroundColor: (t) => scrolled ? alpha(t.palette.background.default, 0.78) : "transparent",
                    backdropFilter: scrolled ? "saturate(180%) blur(16px)" : "none",
                    boxShadow: (t) => scrolled ? `0 1px 0 ${t.palette.divider}` : "none",
                    backgroundImage: scrolled
                        ? "none"
                        : (t) => `linear-gradient(to bottom, ${alpha(t.palette.background.default, 0.85)}, transparent)`
                }}
            >
                <Toolbar sx={{ gap: 2, minHeight: { xs: 64, md: 72 }, paddingX: { xs: 2, md: 4 } }}>
                    <IconButton
                        color="inherit"
                        aria-label="Open menu"
                        onClick={() => setSidebarOpen(true)}
                        sx={{ display: { md: "none" }, marginLeft: -1 }}
                    >
                        <MenuRoundedIcon />
                    </IconButton>

                    <Logo />

                    <Stack direction="row" spacing={0.5} sx={{ display: { xs: "none", md: "flex" }, marginLeft: 4, flexGrow: 1 }}>
                        {menuConfigs.main.map((item) => {
                            const active = isActive(appState, item.state);
                            return (
                                <Button
                                    key={item.path}
                                    component={Link}
                                    to={item.path}
                                    sx={{
                                        color: active ? "text.primary" : "text.secondary",
                                        fontWeight: active ? 700 : 500,
                                        position: "relative",
                                        "&::after": {
                                            content: '""',
                                            position: "absolute",
                                            left: "50%",
                                            bottom: 4,
                                            height: 3,
                                            borderRadius: 3,
                                            width: active ? 18 : 0,
                                            transform: "translateX(-50%)",
                                            backgroundColor: "primary.main",
                                            transition: "width .25s"
                                        },
                                        "&:hover": { color: "text.primary", backgroundColor: "transparent" },
                                        "&:hover::after": { width: 18 }
                                    }}
                                >
                                    {item.display}
                                </Button>
                            );
                        })}
                    </Stack>

                    <Box sx={{ flexGrow: { xs: 1, md: 0 } }} />

                    <Stack direction="row" spacing={{ xs: 0.5, sm: 1 }} alignItems="center">
                        <Tooltip title="Search  ( / )">
                            <IconButton color="inherit" aria-label="Search" onClick={() => navigate("/search")}>
                                <SearchRoundedIcon />
                            </IconButton>
                        </Tooltip>
                        <Tooltip title={themeMode === themeModes.dark ? "Light mode" : "Dark mode"}>
                            <IconButton
                                color="inherit"
                                aria-label="Toggle theme"
                                onClick={() => dispatch(toggleThemeMode())}
                                sx={{ display: { xs: "none", sm: "inline-flex" } }}
                            >
                                {themeMode === themeModes.dark ? <LightModeOutlinedIcon /> : <DarkModeOutlinedIcon />}
                            </IconButton>
                        </Tooltip>
                        {user ? (
                            <UserMenu />
                        ) : (
                            <Button
                                variant="contained"
                                onClick={() => dispatch(setAuthModalOpen(true))}
                                sx={{ marginLeft: 1, whiteSpace: "nowrap", flexShrink: 0, paddingX: { xs: 2, sm: 2.5 } }}
                            >
                                Sign in
                            </Button>
                        )}
                    </Stack>
                </Toolbar>
            </AppBar>
        </>
    );
};

export default Topbar;
