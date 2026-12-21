import { Box } from "@mui/material";
import DeleteSweepOutlinedIcon from "@mui/icons-material/DeleteSweepOutlined";
import HeroSlide from "../components/common/HeroSlide";
import Section from "../components/common/Section";
import MediaSlide from "../components/common/MediaSlide";
import GenreGrid from "../components/common/GenreGrid";
import tmdbConfigs from "../api/configs/tmdb.configs";
import uiConfigs from "../configs/ui.configs";
import { routesGen } from "../routes/routes";
import useRecentlyViewed from "../hooks/useRecentlyViewed";
import { clearRecentlyViewed } from "../utils/recentlyViewed";

const { mediaType, mediaCategory } = tmdbConfigs;

const rows = [
    { header: "Trending movies", type: mediaType.movie, category: mediaCategory.trending },
    { header: "Trending series", type: mediaType.tv, category: mediaCategory.trending },
    { header: "Popular movies", type: mediaType.movie, category: mediaCategory.popular },
    { header: "Popular series", type: mediaType.tv, category: mediaCategory.popular },
    { header: "Now in theaters", type: mediaType.movie, category: "now_playing" },
    { header: "Top rated movies", type: mediaType.movie, category: mediaCategory.top_rated },
    { header: "Top rated series", type: mediaType.tv, category: mediaCategory.top_rated },
    { header: "Coming soon", type: mediaType.movie, category: "upcoming" }
];

const HomePage = () => {
    const recent = useRecentlyViewed();

    return (
        <>
            <HeroSlide mediaType={mediaType.movie} mediaCategory={mediaCategory.trending} />
            <Box sx={{ ...uiConfigs.style.mainContent, marginTop: { xs: -2, md: -10 }, position: "relative", zIndex: 2 }}>
                {recent.length > 0 && (
                    <Section
                        header="Recently viewed"
                        action={{ label: "Clear", onClick: clearRecentlyViewed, icon: <DeleteSweepOutlinedIcon /> }}
                        sx={{ marginTop: 0 }}
                    >
                        <MediaSlide medias={recent} />
                    </Section>
                )}
                {rows.map((row, index) => (
                    <Box key={row.header}>
                        <Section
                            header={row.header}
                            action={{ to: routesGen.mediaList(row.type, row.category) }}
                            sx={index === 0 && recent.length === 0 ? { marginTop: 0 } : undefined}
                        >
                            <MediaSlide mediaType={row.type} mediaCategory={row.category} />
                        </Section>
                        {index === 3 && (
                            <Section header="Browse by genre" subheader="Jump straight into what you're in the mood for">
                                <GenreGrid mediaType={mediaType.movie} />
                            </Section>
                        )}
                    </Box>
                ))}
            </Box>
        </>
    );
};

export default HomePage;
