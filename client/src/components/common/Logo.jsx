import { Box, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import brand from "../../configs/brand.config";

// Brand mark: a lens/reel "C" wrapping a play button. Same artwork as public/favicon.svg.
export const LogoMark = ({ size = 32 }) => (
    <Box
        component="svg"
        viewBox="0 0 64 64"
        aria-hidden="true"
        sx={{ width: size, height: size, flexShrink: 0, filter: "drop-shadow(0 6px 14px rgba(255,61,90,.45))" }}
    >
        <defs>
            <linearGradient id="cv-logo-g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#ff3d5a" />
                <stop offset="1" stopColor="#ff8a3d" />
            </linearGradient>
        </defs>
        <rect width="64" height="64" rx="16" fill="url(#cv-logo-g)" />
        <path d="M45.02 42.93A17 17 0 1 1 45.02 21.07" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
        <path d="M28 24.5v15l12-7.5z" fill="#fff" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
    </Box>
);

const Logo = ({ linked = true, size = "md", showText = true }) => {
    const markSize = size === "lg" ? 44 : 34;
    const [first, second] = brand.nameParts;

    const content = (
        <Box sx={{ display: "inline-flex", alignItems: "center", gap: 1.1 }}>
            <LogoMark size={markSize} />
            {showText && (
                <Typography
                    component="span"
                    sx={{
                        fontFamily: '"Outfit Variable", sans-serif',
                        fontWeight: 800,
                        fontSize: size === "lg" ? "2.1rem" : { xs: "1.35rem", sm: "1.6rem" },
                        letterSpacing: "-0.03em",
                        lineHeight: 1,
                        color: "text.primary"
                    }}
                >
                    {first}
                    <Box
                        component="span"
                        sx={{
                            background: "linear-gradient(120deg, #ff3d5a 10%, #ff8a3d 100%)",
                            WebkitBackgroundClip: "text",
                            backgroundClip: "text",
                            color: "transparent"
                        }}
                    >
                        {second}
                    </Box>
                </Typography>
            )}
        </Box>
    );

    return linked
        ? <Box component={Link} to="/" aria-label={`${brand.name} home`} sx={{ display: "inline-flex" }}>{content}</Box>
        : content;
};

export default Logo;
