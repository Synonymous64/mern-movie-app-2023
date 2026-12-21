import { Box, Paper, Typography } from "@mui/material";
import dayjs from "dayjs";

const languageNames = (() => {
    try { return new Intl.DisplayNames(["en"], { type: "language" }); } catch { return null; }
})();

const money = (value) => new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: "compact",
    maximumFractionDigits: 1
}).format(value);

const date = (value) => (value ? dayjs(value).format("D MMM YYYY") : null);

// Key facts about a movie or series, shown as a compact grid.
const MediaFacts = ({ media, mediaType }) => {
    const facts = mediaType === "tv"
        ? [
            ["Status", media.status],
            ["Type", media.type],
            ["Network", media.networks?.map((n) => n.name).slice(0, 2).join(", ")],
            ["Original language", languageNames?.of(media.original_language) ?? media.original_language],
            ["First aired", date(media.first_air_date)],
            ["Last aired", date(media.last_air_date)],
            ["Next episode", media.next_episode_to_air && `${date(media.next_episode_to_air.air_date)} · S${media.next_episode_to_air.season_number}E${media.next_episode_to_air.episode_number}`],
            ["Studios", media.production_companies?.map((c) => c.name).slice(0, 2).join(", ")]
        ]
        : [
            ["Status", media.status],
            ["Original language", languageNames?.of(media.original_language) ?? media.original_language],
            ["Budget", media.budget > 0 && money(media.budget)],
            ["Box office", media.revenue > 0 && money(media.revenue)],
            ["Original title", media.original_title !== media.title && media.original_title],
            ["Studios", media.production_companies?.map((c) => c.name).slice(0, 2).join(", ")],
            ["Countries", media.production_countries?.map((c) => c.iso_3166_1).join(", ")]
        ];

    const visible = facts.filter(([, value]) => value);

    return (
        <Paper variant="outlined" sx={{ padding: { xs: 2.5, md: 3 }, borderRadius: 4, height: "100%" }}>
            <Typography variant="h6" sx={{ marginBottom: 2.5 }}>Details</Typography>
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr 1fr", sm: "repeat(3, 1fr)", lg: "1fr 1fr", xxl: "repeat(3, 1fr)" }, gap: 2.5 }}>
                {visible.map(([label, value]) => (
                    <Box key={label} sx={{ minWidth: 0 }}>
                        <Typography variant="caption" color="text.secondary" fontWeight={700} sx={{ textTransform: "uppercase", letterSpacing: 0.8 }}>
                            {label}
                        </Typography>
                        <Typography fontWeight={600} sx={{ marginTop: 0.25, wordBreak: "break-word" }}>{value}</Typography>
                    </Box>
                ))}
            </Box>
        </Paper>
    );
};

export default MediaFacts;
