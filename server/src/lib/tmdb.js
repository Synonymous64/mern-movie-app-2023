import axios from "axios";

// Small in-memory TTL cache: TMDB data changes slowly, and this keeps the
// API fast (and well under TMDB rate limits) on a single Render instance.
const TTL_MS = 10 * 60 * 1000;
const MAX_ENTRIES = 500;
const cache = new Map();

let client;
const getClient = () => {
    if (client) return client;
    const key = process.env.TMDB_KEY;
    // Accept either a v3 API key or a v4 "API Read Access Token" (a JWT).
    const isReadToken = key.startsWith("eyJ");
    client = axios.create({
        baseURL: process.env.TMDB_BASE_URL || "https://api.themoviedb.org/3/",
        timeout: 10_000,
        headers: {
            Accept: "application/json",
            ...(isReadToken && { Authorization: `Bearer ${key}` })
        },
        params: isReadToken ? {} : { api_key: key }
    });
    return client;
};

const get = async (endpoint, params = {}) => {
    const cacheKey = `${endpoint}?${new URLSearchParams(params)}`;
    const hit = cache.get(cacheKey);
    if (hit && hit.expires > Date.now()) return structuredClone(hit.data);

    const { data } = await getClient().get(endpoint, { params });

    if (cache.size >= MAX_ENTRIES) cache.delete(cache.keys().next().value);
    cache.set(cacheKey, { data, expires: Date.now() + TTL_MS });
    return structuredClone(data);
};

export const discoverSorts = ["popular", "top_rated", "newest"];

export const mediaCategories = {
    movie: ["trending", "popular", "top_rated", "now_playing", "upcoming"],
    tv: ["trending", "popular", "top_rated", "on_the_air", "airing_today"]
};

const tmdbApi = {
    mediaList: ({ mediaType, mediaCategory, page }) => mediaCategory === "trending"
        ? get(`trending/${mediaType}/week`, { page })
        : get(`${mediaType}/${mediaCategory}`, { page }),
    mediaDetail: ({ mediaType, mediaId }) => get(`${mediaType}/${mediaId}`, {
        append_to_response: "credits,videos,recommendations,images,watch/providers",
        include_image_language: "en,null"
    }),
    mediaGenres: ({ mediaType }) => get(`genre/${mediaType}/list`),
    mediaDiscover: ({ mediaType, genre, sort, page }) => {
        const today = new Date().toISOString().slice(0, 10);
        const dateField = mediaType === "movie" ? "primary_release_date" : "first_air_date";
        const sorts = {
            popular: { sort_by: "popularity.desc" },
            top_rated: { sort_by: "vote_average.desc", "vote_count.gte": 300 },
            newest: { sort_by: `${dateField}.desc`, [`${dateField}.lte`]: today, "vote_count.gte": 10 }
        };
        return get(`discover/${mediaType}`, {
            ...sorts[sort],
            ...(genre && { with_genres: genre }),
            include_adult: false,
            page
        });
    },
    mediaSearch: ({ mediaType, query, page }) => get(`search/${mediaType}`, { query, page }),
    personDetail: ({ personId }) => get(`person/${personId}`),
    personMedias: ({ personId }) => get(`person/${personId}/combined_credits`)
};

export default tmdbApi;
