import usePageTitle from "../hooks/usePageTitle";
import { Box, Button, Stack, Toolbar, Typography } from "@mui/material";
import { Link } from "react-router-dom";

const NotFound = () => {
    usePageTitle("Page not found");
    return (
    <>
        <Toolbar sx={{ minHeight: { xs: 64, md: 72 } }} />
        <Stack alignItems="center" justifyContent="center" textAlign="center" spacing={2} sx={{ minHeight: "60vh", paddingX: 2 }}>
            <Typography
                sx={{
                    fontFamily: '"Outfit Variable", sans-serif',
                    fontWeight: 800,
                    fontSize: { xs: "6rem", md: "9rem" },
                    lineHeight: 1,
                    background: (t) => `linear-gradient(135deg, ${t.palette.primary.main}, #ff8a3d)`,
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    color: "transparent"
                }}
            >
                404
            </Typography>
            <Typography variant="h5">This page took an unexpected plot twist</Typography>
            <Typography color="text.secondary" sx={{ maxWidth: 440 }}>
                The page you're looking for doesn't exist or may have been moved.
            </Typography>
            <Box sx={{ paddingTop: 1 }}>
                <Button variant="contained" size="large" component={Link} to="/">Back to home</Button>
            </Box>
        </Stack>
    </>
    );
};

export default NotFound;
