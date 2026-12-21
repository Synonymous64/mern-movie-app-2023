import { Box, Button, Stack, Typography } from "@mui/material";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import { Link } from "react-router-dom";

// A titled content block. `action` renders a "See all"-style link on the right.
const Section = ({ header, subheader, action, children, sx }) => (
    <Box component="section" sx={{ marginTop: { xs: 5, md: 7 }, color: "text.primary", ...sx }}>
        {header && (
            <Stack direction="row" alignItems="flex-end" justifyContent="space-between" spacing={2} sx={{ marginBottom: 2.5 }}>
                <Box>
                    <Typography
                        variant="h5"
                        component="h2"
                        sx={{
                            position: "relative",
                            paddingLeft: 1.75,
                            fontSize: { xs: "1.25rem", md: "1.5rem" },
                            "&::before": {
                                content: '""',
                                position: "absolute",
                                left: 0,
                                top: "12%",
                                height: "76%",
                                width: 4,
                                borderRadius: 4,
                                backgroundColor: "primary.main"
                            }
                        }}
                    >
                        {header}
                    </Typography>
                    {subheader && (
                        <Typography variant="body2" color="text.secondary" sx={{ paddingLeft: 1.75, marginTop: 0.5 }}>
                            {subheader}
                        </Typography>
                    )}
                </Box>
                {action && (
                    <Button
                        {...(action.to ? { component: Link, to: action.to } : { onClick: action.onClick })}
                        size="small"
                        endIcon={action.to ? <ChevronRightRoundedIcon /> : action.icon}
                        sx={{ color: "text.secondary", flexShrink: 0, "&:hover": { color: "primary.main" } }}
                    >
                        {action.label || "See all"}
                    </Button>
                )}
            </Stack>
        )}
        {children}
    </Box>
);

export default Section;
