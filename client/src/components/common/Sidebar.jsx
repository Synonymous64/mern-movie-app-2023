import { Box, Divider, Drawer, IconButton, List, ListItemButton, ListItemIcon, ListItemText, Stack, Typography } from "@mui/material";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import LoginRoundedIcon from "@mui/icons-material/LoginRounded";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import menuConfigs from "../../configs/menu.configs";
import uiConfigs from "../../configs/ui.configs";
import { themeModes } from "../../configs/theme.configs";
import { toggleThemeMode } from "../../redux/features/themeModeSlice";
import { setAuthModalOpen } from "../../redux/features/authModalSlice";
import Logo from "./Logo";

const isActive = (appState, state) => appState === state || appState?.startsWith(`${state}.`);

const NavItem = ({ item, active, onClick }) => (
    <ListItemButton
        component={Link}
        to={item.path}
        onClick={onClick}
        selected={active}
        sx={{
            borderRadius: 2.5,
            marginY: 0.5,
            "&.Mui-selected": {
                backgroundColor: "primary.main",
                color: "primary.contrastText",
                "& .MuiListItemIcon-root": { color: "inherit" },
                "&:hover": { backgroundColor: "primary.dark" }
            }
        }}
    >
        <ListItemIcon sx={{ minWidth: 40 }}>{item.icon}</ListItemIcon>
        <ListItemText primary={item.display} slotProps={{ primary: { fontWeight: 600 } }} />
    </ListItemButton>
);

const SectionLabel = ({ children }) => (
    <Typography variant="overline" color="text.secondary" sx={{ display: "block", paddingX: 2, marginTop: 2, fontWeight: 700 }}>
        {children}
    </Typography>
);

const Sidebar = ({ open, onClose }) => {
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.user);
    const { appState } = useSelector((state) => state.appState);
    const { themeMode } = useSelector((state) => state.themeMode);

    return (
        <Drawer
            open={open}
            onClose={onClose}
            slotProps={{ paper: { sx: { width: uiConfigs.size.sidebarWidth, borderRight: 0, backgroundColor: "background.default" } } }}
        >
            <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ padding: 2, paddingLeft: 2.5 }}>
                <Box onClick={onClose}><Logo /></Box>
                <IconButton aria-label="Close menu" onClick={onClose}><CloseRoundedIcon /></IconButton>
            </Stack>
            <Divider />
            <List sx={{ paddingX: 1.5 }}>
                <SectionLabel>Menu</SectionLabel>
                {menuConfigs.main.map((item) => (
                    <NavItem key={item.path} item={item} active={isActive(appState, item.state)} onClick={onClose} />
                ))}

                {user ? (
                    <>
                        <SectionLabel>Personal</SectionLabel>
                        {menuConfigs.user.map((item) => (
                            <NavItem key={item.path} item={item} active={isActive(appState, item.state)} onClick={onClose} />
                        ))}
                    </>
                ) : (
                    <ListItemButton
                        sx={{ borderRadius: 2.5, marginTop: 1 }}
                        onClick={() => { onClose(); dispatch(setAuthModalOpen(true)); }}
                    >
                        <ListItemIcon sx={{ minWidth: 40 }}><LoginRoundedIcon /></ListItemIcon>
                        <ListItemText primary="Sign in" slotProps={{ primary: { fontWeight: 600 } }} />
                    </ListItemButton>
                )}

                <SectionLabel>Theme</SectionLabel>
                <ListItemButton sx={{ borderRadius: 2.5 }} onClick={() => dispatch(toggleThemeMode())}>
                    <ListItemIcon sx={{ minWidth: 40 }}>
                        {themeMode === themeModes.dark ? <DarkModeOutlinedIcon /> : <LightModeOutlinedIcon />}
                    </ListItemIcon>
                    <ListItemText
                        primary={themeMode === themeModes.dark ? "Dark mode" : "Light mode"}
                        secondary="Tap to switch"
                        slotProps={{ primary: { fontWeight: 600 } }}
                    />
                </ListItemButton>
            </List>
        </Drawer>
    );
};

export default Sidebar;
