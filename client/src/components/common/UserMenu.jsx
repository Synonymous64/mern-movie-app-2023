import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Box, ButtonBase, Divider, ListItemIcon, ListItemText, Menu, MenuItem, Typography } from "@mui/material";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import { toast } from "react-toastify";
import menuConfigs from "../../configs/menu.configs";
import { setUser } from "../../redux/features/userSlice";
import TextAvatar from "./TextAvatar";

const UserMenu = () => {
    const { user } = useSelector((state) => state.user);
    const dispatch = useDispatch();
    const [anchorEl, setAnchorEl] = useState(null);

    if (!user) return null;

    const close = () => setAnchorEl(null);

    return (
        <>
            <ButtonBase
                onClick={(e) => setAnchorEl(e.currentTarget)}
                aria-label="Account menu"
                sx={{ borderRadius: 99, padding: 0.5, paddingRight: { xs: 0.5, sm: 1.25 }, gap: 1, "&:hover": { backgroundColor: "action.hover" } }}
            >
                <TextAvatar text={user.displayName} size={34} />
                <Typography fontWeight={600} sx={{ display: { xs: "none", sm: "block" }, maxWidth: 140 }} noWrap>
                    {user.displayName}
                </Typography>
                <KeyboardArrowDownRoundedIcon fontSize="small" sx={{ display: { xs: "none", sm: "block" } }} />
            </ButtonBase>
            <Menu
                open={Boolean(anchorEl)}
                anchorEl={anchorEl}
                onClose={close}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                transformOrigin={{ vertical: "top", horizontal: "right" }}
                slotProps={{ paper: { sx: { minWidth: 230 } } }}
            >
                <Box sx={{ paddingX: 2, paddingY: 1.25 }}>
                    <Typography fontWeight={700} noWrap>{user.displayName}</Typography>
                    <Typography variant="body2" color="text.secondary" noWrap>@{user.username}</Typography>
                </Box>
                <Divider sx={{ marginBottom: 0.5 }} />
                {menuConfigs.user.map((item) => (
                    <MenuItem key={item.path} component={Link} to={item.path} onClick={close} sx={{ paddingY: 1 }}>
                        <ListItemIcon>{item.icon}</ListItemIcon>
                        <ListItemText>{item.display}</ListItemText>
                    </MenuItem>
                ))}
                <Divider />
                <MenuItem
                    onClick={() => {
                        close();
                        dispatch(setUser(null));
                        toast.info("You've been signed out");
                    }}
                    sx={{ paddingY: 1, color: "primary.main" }}
                >
                    <ListItemIcon sx={{ color: "inherit" }}><LogoutOutlinedIcon /></ListItemIcon>
                    <ListItemText>Sign out</ListItemText>
                </MenuItem>
            </Menu>
        </>
    );
};

export default UserMenu;
