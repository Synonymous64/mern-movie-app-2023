const mediaType = {
    movie: "movie",
    tv: "tv"
};

const mediaCategory = {
    trending: "trending",
    popular: "popular",
    top_rated: "top_rated"
};

// Categories offered on the browse pages, per media type.
const categories = {
    movie: [
        { value: "popular", label: "Popular" },
        { value: "trending", label: "Trending" },
        { value: "top_rated", label: "Top Rated" },
        { value: "now_playing", label: "Now Playing" },
        { value: "upcoming", label: "Upcoming" }
    ],
    tv: [
        { value: "popular", label: "Popular" },
        { value: "trending", label: "Trending" },
        { value: "top_rated", label: "Top Rated" },
        { value: "on_the_air", label: "On The Air" },
        { value: "airing_today", label: "Airing Today" }
    ]
};

const image = (size) => (imgEndpoint) => (imgEndpoint ? `https://image.tmdb.org/t/p/${size}${imgEndpoint}` : null);

const backdropPath = image("original");
const backdropMediumPath = image("w1280");
const posterPath = image("w500");
const posterSmallPath = image("w342");
const profilePath = image("w185");

const youtubeEmbed = (videoId) =>
    `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`;
const youtubeThumbnail = (videoId) => `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

const isMediaType = (type) => Object.values(mediaType).includes(type);

const releaseYear = (media) => {
    const date = media.release_date || media.first_air_date;
    return date ? date.split("-")[0] : null;
};

const tmdbConfigs = {
    mediaType,
    mediaCategory,
    categories,
    backdropPath,
    backdropMediumPath,
    posterPath,
    posterSmallPath,
    profilePath,
    youtubeEmbed,
    youtubeThumbnail,
    isMediaType,
    releaseYear
};

export default tmdbConfigs;
