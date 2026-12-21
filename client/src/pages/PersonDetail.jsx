import { useEffect, useMemo, useState } from "react";
import { Box, Button, Chip, Skeleton, Stack, Toolbar, Typography } from "@mui/material";
import PersonOutlineRoundedIcon from "@mui/icons-material/PersonOutlineRounded";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import dayjs from "dayjs";
import tmdbConfigs from "../api/configs/tmdb.configs";
import personApi from "../api/modules/person.api";
import uiConfigs from "../configs/ui.configs";
import Section from "../components/common/Section";
import MediaGrid from "../components/common/MediaGrid";
import NotFound from "./NotFound";
import usePageTitle from "../hooks/usePageTitle";

const PAGE_SIZE = 12;

const releaseTime = (media) => {
    const time = new Date(media.release_date || media.first_air_date).getTime();
    return Number.isNaN(time) ? 0 : time;
};

const Fact = ({ label, value }) => value ? (
    <Box>
        <Typography variant="caption" color="text.secondary" fontWeight={600} sx={{ textTransform: "uppercase", letterSpacing: 0.6 }}>
            {label}
        </Typography>
        <Typography fontWeight={500}>{value}</Typography>
    </Box>
) : null;

const PersonDetail = () => {
    const { personId } = useParams();
    const [person, setPerson] = useState(null);
    const [credits, setCredits] = useState(null);
    const [notFound, setNotFound] = useState(false);
    const [bioExpanded, setBioExpanded] = useState(false);
    const [filter, setFilter] = useState("all");
    const [visible, setVisible] = useState(PAGE_SIZE);
    usePageTitle(person?.name);

    useEffect(() => {
        let ignore = false;
        const load = async () => {
            setPerson(null);
            setCredits(null);
            setNotFound(false);
            setBioExpanded(false);
            setVisible(PAGE_SIZE);
            const [detail, medias] = await Promise.all([
                personApi.detail({ personId }),
                personApi.medias({ personId })
            ]);
            if (ignore) return;
            if (detail.err?.status === 404) return setNotFound(true);
            if (detail.err) toast.error(detail.err.message);
            if (detail.response) {
                setPerson(detail.response);
            }
            if (medias.response) setCredits(medias.response);
        };
        load();
        return () => { ignore = true; };
    }, [personId]);

    // Combined credits can list the same title several times (multiple roles); keep one of each, newest first.
    const medias = useMemo(() => {
        const list = [...(credits?.cast ?? []), ...(credits?.crew ?? [])]
            .filter((m) => m.media_type === "movie" || m.media_type === "tv");
        const unique = list.filter((m, i) => list.findIndex((x) => x.id === m.id && x.media_type === m.media_type) === i);
        return unique.sort((a, b) => releaseTime(b) - releaseTime(a));
    }, [credits]);

    const filtered = filter === "all" ? medias : medias.filter((m) => m.media_type === filter);

    if (notFound) return <NotFound />;

    return (
        <>
            <Toolbar sx={{ minHeight: { xs: 64, md: 72 } }} />
            <Box sx={{ ...uiConfigs.style.mainContent, paddingTop: { xs: 3, md: 5 } }}>
                <Stack direction={{ xs: "column", md: "row" }} spacing={{ xs: 3, md: 5 }} alignItems={{ xs: "center", md: "flex-start" }}>
                    {person ? (
                        <Box sx={{
                            width: { xs: "55%", sm: 240, md: 280 },
                            flexShrink: 0,
                            aspectRatio: "2 / 3",
                            borderRadius: 4,
                            overflow: "hidden",
                            backgroundColor: "action.hover",
                            boxShadow: "0 24px 50px -20px rgba(0,0,0,.6)",
                            display: "grid",
                            placeItems: "center"
                        }}>
                            {person.profile_path ? (
                                <Box component="img" src={tmdbConfigs.posterPath(person.profile_path)} alt={person.name}
                                    sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                            ) : (
                                <PersonOutlineRoundedIcon sx={{ fontSize: 80, color: "text.disabled" }} />
                            )}
                        </Box>
                    ) : (
                        <Skeleton variant="rounded" sx={{ width: { xs: "55%", sm: 240, md: 280 }, height: "auto", aspectRatio: "2 / 3", flexShrink: 0, borderRadius: 4 }} />
                    )}

                    <Stack spacing={2.5} sx={{ width: "100%", minWidth: 0 }}>
                        {person ? (
                            <>
                                <Typography variant="h3" component="h1" sx={{ fontSize: { xs: "2rem", md: "2.8rem" }, letterSpacing: "-0.02em" }}>
                                    {person.name}
                                </Typography>
                                <Stack direction="row" spacing={{ xs: 3, md: 5 }} flexWrap="wrap" useFlexGap>
                                    <Fact label="Known for" value={person.known_for_department} />
                                    <Fact
                                        label="Born"
                                        value={person.birthday && `${dayjs(person.birthday).format("D MMM YYYY")}${person.deathday ? "" : ` (age ${dayjs().diff(person.birthday, "year")})`}`}
                                    />
                                    <Fact label="Died" value={person.deathday && dayjs(person.deathday).format("D MMM YYYY")} />
                                    <Fact label="Place of birth" value={person.place_of_birth} />
                                    <Fact label="Credits" value={medias.length || null} />
                                </Stack>
                                {person.biography && (
                                    <Box>
                                        <Typography variant="h6" sx={{ marginBottom: 1 }}>Biography</Typography>
                                        <Typography
                                            color="text.secondary"
                                            sx={{ lineHeight: 1.75, whiteSpace: "pre-line", ...(bioExpanded ? {} : uiConfigs.style.typoLines(6)) }}
                                        >
                                            {person.biography}
                                        </Typography>
                                        {person.biography.length > 600 && (
                                            <Button size="small" onClick={() => setBioExpanded((v) => !v)} sx={{ marginTop: 1, marginLeft: -1 }}>
                                                {bioExpanded ? "Show less" : "Read more"}
                                            </Button>
                                        )}
                                    </Box>
                                )}
                            </>
                        ) : (
                            <>
                                <Skeleton sx={{ fontSize: "3rem" }} width="60%" />
                                <Skeleton width="40%" />
                                <Skeleton />
                                <Skeleton />
                                <Skeleton width="80%" />
                            </>
                        )}
                    </Stack>
                </Stack>

                <Section header="Known for">
                    <Stack direction="row" spacing={1} sx={{ marginBottom: 2.5 }}>
                        {[["all", "All"], ["movie", "Movies"], ["tv", "TV Series"]].map(([value, label]) => (
                            <Chip
                                key={value}
                                label={label}
                                clickable
                                color={filter === value ? "primary" : "default"}
                                variant={filter === value ? "filled" : "outlined"}
                                onClick={() => { setFilter(value); setVisible(PAGE_SIZE); }}
                                sx={{ fontWeight: 600, borderRadius: 99 }}
                            />
                        ))}
                    </Stack>
                    <MediaGrid medias={filtered.slice(0, visible)} loading={!credits} />
                    {credits && filtered.length === 0 && (
                        <Typography color="text.secondary">No credits to show.</Typography>
                    )}
                    {visible < filtered.length && (
                        <Box sx={{ display: "flex", justifyContent: "center", marginTop: 4 }}>
                            <Button variant="outlined" size="large" onClick={() => setVisible((v) => v + PAGE_SIZE)}>Load more</Button>
                        </Box>
                    )}
                </Section>
            </Box>
        </>
    );
};

export default PersonDetail;
