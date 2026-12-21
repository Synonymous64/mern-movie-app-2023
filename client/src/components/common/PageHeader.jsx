import { Box, Stack, Toolbar, Typography } from "@mui/material";
import uiConfigs from "../../configs/ui.configs";

// Header used by the simpler pages (search, favorites, reviews, settings).
const PageHeader = ({ title, subtitle, action }) => (
    <>
        <Toolbar sx={{ minHeight: { xs: 64, md: 72 } }} />
        <Box sx={{ ...uiConfigs.style.mainContent, paddingTop: { xs: 3, md: 5 }, paddingBottom: 0 }}>
            <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems={{ sm: "flex-end" }} spacing={2}>
                <Box>
                    <Typography variant="h3" component="h1" sx={{ fontSize: { xs: "1.9rem", md: "2.6rem" }, letterSpacing: "-0.02em" }}>
                        {title}
                    </Typography>
                    {subtitle && <Typography color="text.secondary" sx={{ marginTop: 0.75 }}>{subtitle}</Typography>}
                </Box>
                {action}
            </Stack>
        </Box>
    </>
);

export default PageHeader;
