// Horizontal page padding per breakpoint (theme spacing units). Rows use it to bleed to the screen edge.
export const pagePaddingX = { xs: 2, sm: 3, md: 5, lg: 6, xxl: 8 };
export const negativePagePaddingX = Object.fromEntries(Object.entries(pagePaddingX).map(([k, v]) => [k, -v]));

const uiConfigs = {
    style: {
        gradientBgImage: {
            dark: { backgroundImage: "linear-gradient(to top, #0a0a0f 0%, rgba(10,10,15,0.6) 40%, rgba(10,10,15,0) 100%)" },
            light: { backgroundImage: "linear-gradient(to top, #f4f4f7 0%, rgba(244,244,247,0.6) 40%, rgba(244,244,247,0) 100%)" }
        },
        horizontalGradientBgImage: {
            dark: { backgroundImage: "linear-gradient(to right, rgba(10,10,15,0.95) 0%, rgba(10,10,15,0.7) 35%, rgba(10,10,15,0) 75%)" },
            light: { backgroundImage: "linear-gradient(to right, rgba(244,244,247,0.97) 0%, rgba(244,244,247,0.75) 35%, rgba(244,244,247,0) 75%)" }
        },
        typoLines: (lines, textAlign) => ({
            textAlign: textAlign || "left",
            display: "-webkit-box",
            overflow: "hidden",
            WebkitBoxOrient: "vertical",
            WebkitLineClamp: lines
        }),
        // Content spans the screen (capped only on ultra-wide displays) with responsive side padding.
        mainContent: {
            maxWidth: "2560px",
            marginX: "auto",
            paddingX: pagePaddingX,
            paddingY: 2
        },
        backgroundImage: (imgPath) => ({
            position: "relative",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundColor: "action.hover",
            backgroundImage: imgPath ? `url(${imgPath})` : "none"
        })
    },
    size: {
        sidebarWidth: "280px",
        contentMaxWidth: "2560px"
    }
};

export default uiConfigs;
