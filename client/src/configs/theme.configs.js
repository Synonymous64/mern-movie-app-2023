import { alpha, createTheme } from "@mui/material/styles";

export const themeModes = {
    dark: "dark",
    light: "light"
};

const headingFont = '"Outfit Variable", "Inter Variable", system-ui, sans-serif';
const bodyFont = '"Inter Variable", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';

const palettes = {
    dark: {
        primary: { main: "#ff3d5a", light: "#ff6b81", dark: "#d92644", contrastText: "#ffffff" },
        secondary: { main: "#ffc247", contrastText: "#1a1206" },
        background: { default: "#0a0a0f", paper: "#14141c" },
        text: { primary: "#f5f5f7", secondary: "rgba(245,245,247,0.64)" },
        divider: "rgba(255,255,255,0.08)"
    },
    light: {
        primary: { main: "#e11d48", light: "#f43f5e", dark: "#be123c", contrastText: "#ffffff" },
        secondary: { main: "#d97706", contrastText: "#ffffff" },
        background: { default: "#f4f4f7", paper: "#ffffff" },
        text: { primary: "#14141c", secondary: "rgba(20,20,28,0.62)" },
        divider: "rgba(20,20,28,0.08)"
    }
};

const themeConfigs = {
    custom: ({ mode }) => {
        const palette = palettes[mode] ?? palettes.dark;

        return createTheme({
            // Extra "xxl" breakpoint so large monitors get more columns instead of giant cards.
            breakpoints: { values: { xs: 0, sm: 600, md: 900, lg: 1200, xl: 1536, xxl: 1920 } },
            palette: { mode, ...palette },
            shape: { borderRadius: 12 },
            typography: {
                fontFamily: bodyFont,
                h1: { fontFamily: headingFont, fontWeight: 800 },
                h2: { fontFamily: headingFont, fontWeight: 800 },
                h3: { fontFamily: headingFont, fontWeight: 800 },
                h4: { fontFamily: headingFont, fontWeight: 700 },
                h5: { fontFamily: headingFont, fontWeight: 700 },
                h6: { fontFamily: headingFont, fontWeight: 600 },
                button: { fontWeight: 600, textTransform: "none", letterSpacing: 0.2 }
            },
            components: {
                MuiCssBaseline: {
                    styleOverrides: {
                        // Scale all rem-based sizes up a little on big monitors.
                        html: {
                            scrollBehavior: "smooth",
                            "@media (min-width: 1920px)": { fontSize: "17px" },
                            "@media (min-width: 2400px)": { fontSize: "18px" }
                        },
                        body: {
                            WebkitFontSmoothing: "antialiased",
                            MozOsxFontSmoothing: "grayscale",
                            scrollbarColor: `${alpha(palette.text.primary, 0.25)} transparent`
                        },
                        a: { color: "inherit", textDecoration: "none" },
                        "::selection": { background: alpha(palette.primary.main, 0.35) },
                        "*::-webkit-scrollbar": { width: 10, height: 10 },
                        "*::-webkit-scrollbar-thumb": {
                            backgroundColor: alpha(palette.text.primary, 0.2),
                            borderRadius: 8,
                            border: "2px solid transparent",
                            backgroundClip: "content-box"
                        },
                        ".swiper-pagination-bullet": { backgroundColor: palette.text.primary },
                        ".swiper-pagination-bullet-active": { backgroundColor: palette.primary.main }
                    }
                },
                MuiButton: {
                    defaultProps: { disableElevation: true },
                    styleOverrides: {
                        root: { borderRadius: 999, paddingInline: 20 },
                        sizeLarge: { paddingBlock: 10, paddingInline: 28, fontSize: "1rem" },
                        containedPrimary: {
                            boxShadow: `0 8px 24px -8px ${alpha(palette.primary.main, 0.6)}`,
                            "&:hover": { boxShadow: `0 10px 28px -8px ${alpha(palette.primary.main, 0.75)}` }
                        }
                    }
                },
                MuiIconButton: {
                    styleOverrides: { root: { transition: "background-color .2s, transform .2s" } }
                },
                MuiChip: {
                    styleOverrides: { root: { borderRadius: 8, fontWeight: 500 } }
                },
                MuiPaper: {
                    styleOverrides: { root: { backgroundImage: "none" } }
                },
                MuiOutlinedInput: {
                    styleOverrides: { root: { borderRadius: 12 } }
                },
                MuiDialog: {
                    styleOverrides: { paper: { borderRadius: 20 } }
                },
                MuiMenu: {
                    styleOverrides: { paper: { borderRadius: 14, marginTop: 8 } }
                },
                MuiSkeleton: {
                    defaultProps: { animation: "wave" },
                    styleOverrides: { rounded: { borderRadius: 12 } }
                },
                MuiTooltip: {
                    styleOverrides: { tooltip: { borderRadius: 8, fontSize: 12 } }
                }
            }
        });
    }
};

export default themeConfigs;
