import { useEffect, useState } from "react";
import { Box, Skeleton, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import genreApi from "../../api/modules/genre.api";
import { routesGen } from "../../routes/routes";

// Hue per tile, cycled, so the grid looks varied but cohesive.
const hues = [350, 20, 38, 160, 190, 215, 260, 290, 320, 5, 140, 240];

// 12 tiles fill whole rows at 2/3/4/6 columns; ultra-wide (8 columns) shows 16.
const GenreGrid = ({ mediaType = "movie", limit = 16, baseLimit = 12 }) => {
    const [genres, setGenres] = useState(null);

    useEffect(() => {
        let ignore = false;
        genreApi.getList({ mediaType }).then(({ response }) => {
            if (!ignore) setGenres(response?.genres ?? []);
        });
        return () => { ignore = true; };
    }, [mediaType]);

    return (
        <Box sx={{
            display: "grid",
            gap: { xs: 1.5, md: 2 },
            gridTemplateColumns: {
                xs: "repeat(2, 1fr)",
                sm: "repeat(3, 1fr)",
                md: "repeat(4, 1fr)",
                lg: "repeat(6, 1fr)",
                xxl: "repeat(8, 1fr)"
            }
        }}>
            {!genres && Array.from({ length: limit }).map((_, i) => (
                <Skeleton key={i} variant="rounded" sx={{ height: { xs: 72, md: 92 }, display: i >= baseLimit ? { xs: "none", xxl: "block" } : "block" }} />
            ))}
            {genres?.slice(0, limit).map((genre, i) => {
                const hue = hues[i % hues.length];
                return (
                    <Box
                        key={genre.id}
                        component={Link}
                        to={`${routesGen.mediaList(mediaType)}?genre=${genre.id}`}
                        sx={{
                            position: "relative",
                            overflow: "hidden",
                            height: { xs: 72, md: 92 },
                            borderRadius: 3,
                            display: i >= baseLimit ? { xs: "none", xxl: "flex" } : "flex",
                            alignItems: "flex-end",
                            padding: 2,
                            color: "#fff",
                            background: `linear-gradient(135deg, hsl(${hue} 75% 52%), hsl(${(hue + 40) % 360} 80% 38%))`,
                            transition: "transform .25s, box-shadow .25s",
                            "&::after": {
                                content: '""',
                                position: "absolute",
                                right: -24,
                                top: -24,
                                width: 96,
                                height: 96,
                                borderRadius: "50%",
                                background: "rgba(255,255,255,.14)"
                            },
                            "&:hover": { transform: "translateY(-3px)", boxShadow: `0 14px 30px -12px hsl(${hue} 75% 45%)` }
                        }}
                    >
                        <Typography fontWeight={700} sx={{ position: "relative", zIndex: 1, fontSize: { xs: "0.95rem", md: "1.05rem" } }}>
                            {genre.name}
                        </Typography>
                    </Box>
                );
            })}
        </Box>
    );
};

export default GenreGrid;
