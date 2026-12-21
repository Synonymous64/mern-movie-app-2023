import { Box, Button, Stack, Typography } from "@mui/material";
import { Link } from "react-router-dom";

const EmptyState = ({ icon, title, description, action }) => (
    <Stack alignItems="center" textAlign="center" spacing={1.5} sx={{ paddingY: { xs: 6, md: 10 }, paddingX: 2 }}>
        {icon && (
            <Box sx={{
                width: 84,
                height: 84,
                borderRadius: "50%",
                display: "grid",
                placeItems: "center",
                color: "primary.main",
                backgroundColor: "action.hover",
                marginBottom: 1,
                "& svg": { fontSize: 40 }
            }}>
                {icon}
            </Box>
        )}
        <Typography variant="h6">{title}</Typography>
        {description && (
            <Typography color="text.secondary" sx={{ maxWidth: 420 }}>{description}</Typography>
        )}
        {action && (
            <Box sx={{ paddingTop: 1.5 }}>
                {action.to ? (
                    <Button variant="contained" component={Link} to={action.to}>{action.label}</Button>
                ) : (
                    <Button variant="contained" onClick={action.onClick}>{action.label}</Button>
                )}
            </Box>
        )}
    </Stack>
);

export default EmptyState;
