import { useMemo, useState } from "react";
import { Avatar, Box, Link as MuiLink, MenuItem, Paper, Stack, TextField, Tooltip, Typography } from "@mui/material";
import OpenInNewRoundedIcon from "@mui/icons-material/OpenInNewRounded";
import TvOffOutlinedIcon from "@mui/icons-material/TvOffOutlined";

const REGION_KEY = "watchRegion";
const logo = (path) => `https://image.tmdb.org/t/p/w92${path}`;

const regionNames = (() => {
    try { return new Intl.DisplayNames(["en"], { type: "region" }); } catch { return null; }
})();
const regionName = (code) => regionNames?.of(code) ?? code;

const defaultRegion = () => {
    const saved = localStorage.getItem(REGION_KEY);
    if (saved) return saved;
    const fromLocale = (navigator.language || "").split("-")[1];
    return fromLocale?.length === 2 ? fromLocale.toUpperCase() : "US";
};

const groups = [
    { key: "flatrate", label: "Stream" },
    { key: "free", label: "Free" },
    { key: "ads", label: "With ads" },
    { key: "rent", label: "Rent" },
    { key: "buy", label: "Buy" }
];

const ProviderLogo = ({ provider }) => (
    <Tooltip title={provider.provider_name}>
        <Avatar
            variant="rounded"
            src={logo(provider.logo_path)}
            alt={provider.provider_name}
            sx={{ width: 48, height: 48, borderRadius: 2.5, boxShadow: "0 4px 14px rgba(0,0,0,.25)" }}
        />
    </Tooltip>
);

// "Where to watch": streaming / rent / buy availability per country. Data by JustWatch via TMDB.
const WatchProviders = ({ providers = {} }) => {
    const regions = useMemo(
        () => Object.keys(providers).sort((a, b) => regionName(a).localeCompare(regionName(b))),
        [providers]
    );
    const [region, setRegion] = useState(defaultRegion);

    const current = providers[region];
    const available = groups.filter((g) => current?.[g.key]?.length);

    const onRegionChange = (value) => {
        setRegion(value);
        localStorage.setItem(REGION_KEY, value);
    };

    return (
        <Paper variant="outlined" sx={{ padding: { xs: 2.5, md: 3 }, borderRadius: 4, height: "100%" }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={2} sx={{ marginBottom: 2.5 }}>
                <Typography variant="h6">Where to watch</Typography>
                {regions.length > 0 && (
                    <TextField
                        select
                        size="small"
                        label="Country"
                        value={regions.includes(region) ? region : ""}
                        onChange={(e) => onRegionChange(e.target.value)}
                        sx={{ minWidth: 180 }}
                        slotProps={{ select: { MenuProps: { slotProps: { paper: { sx: { maxHeight: 360 } } } } } }}
                    >
                        {regions.map((code) => <MenuItem key={code} value={code}>{regionName(code)}</MenuItem>)}
                    </TextField>
                )}
            </Stack>

            {available.length > 0 ? (
                <Stack spacing={2.25}>
                    {available.map((group) => (
                        <Box key={group.key}>
                            <Typography variant="caption" color="text.secondary" fontWeight={700} sx={{ textTransform: "uppercase", letterSpacing: 0.8 }}>
                                {group.label}
                            </Typography>
                            <Stack direction="row" spacing={1.25} flexWrap="wrap" useFlexGap sx={{ marginTop: 1 }}>
                                {current[group.key].map((p) => <ProviderLogo key={p.provider_id} provider={p} />)}
                            </Stack>
                        </Box>
                    ))}
                </Stack>
            ) : (
                <Stack direction="row" spacing={1.5} alignItems="center" sx={{ color: "text.secondary", paddingY: 1 }}>
                    <TvOffOutlinedIcon />
                    <Typography>
                        {regions.length
                            ? `Not available to stream in ${regionName(region)}. Try another country.`
                            : "No streaming information available yet."}
                    </Typography>
                </Stack>
            )}

            <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={2} sx={{ marginTop: 3 }}>
                <Typography variant="caption" color="text.secondary">Availability data by JustWatch</Typography>
                {current?.link && (
                    <MuiLink href={current.link} target="_blank" rel="noopener noreferrer" underline="hover"
                        sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, fontSize: 14, fontWeight: 600 }}>
                        All options <OpenInNewRoundedIcon sx={{ fontSize: 16 }} />
                    </MuiLink>
                )}
            </Stack>
        </Paper>
    );
};

export default WatchProviders;
