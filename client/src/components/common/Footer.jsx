import { Box, Divider, Link as MuiLink, Stack, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import menuConfigs from "../../configs/menu.configs";
import uiConfigs from "../../configs/ui.configs";
import Logo from "./Logo";
import brand from "../../configs/brand.config";

const Footer = () => (
    <Box component="footer" sx={{ marginTop: { xs: 8, md: 12 }, borderTop: 1, borderColor: "divider", backgroundColor: "background.paper" }}>
        <Box sx={{ ...uiConfigs.style.mainContent, paddingY: { xs: 5, md: 6 } }}>
            <Stack direction={{ xs: "column", md: "row" }} justifyContent="space-between" spacing={4}>
                <Stack spacing={1.5} sx={{ maxWidth: 380 }}>
                    <Logo />
                    <Typography variant="body2" color="text.secondary">
                        {brand.description}
                    </Typography>
                </Stack>
                <Stack direction="row" spacing={{ xs: 6, md: 10 }}>
                    <Stack spacing={1}>
                        <Typography variant="overline" fontWeight={700} color="text.secondary">Browse</Typography>
                        {menuConfigs.main.map((item) => (
                            <MuiLink key={item.path} component={Link} to={item.path} underline="none" color="text.primary"
                                sx={{ "&:hover": { color: "primary.main" } }}>
                                {item.display}
                            </MuiLink>
                        ))}
                    </Stack>
                    <Stack spacing={1}>
                        <Typography variant="overline" fontWeight={700} color="text.secondary">Account</Typography>
                        {menuConfigs.user.map((item) => (
                            <MuiLink key={item.path} component={Link} to={item.path} underline="none" color="text.primary"
                                sx={{ "&:hover": { color: "primary.main" } }}>
                                {item.display}
                            </MuiLink>
                        ))}
                    </Stack>
                </Stack>
            </Stack>
            <Divider sx={{ marginY: 4 }} />
            <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" spacing={1.5}>
                <Typography variant="body2" color="text.secondary">
                    © {new Date().getFullYear()} {brand.name}. Built by Prajwal Urkude.
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    Data &amp; images provided by{" "}
                    <MuiLink href="https://www.themoviedb.org/" target="_blank" rel="noopener noreferrer" color="primary">
                        TMDB
                    </MuiLink>
                    . This product uses the TMDB API but is not endorsed or certified by TMDB.
                </Typography>
            </Stack>
        </Box>
    </Box>
);

export default Footer;
