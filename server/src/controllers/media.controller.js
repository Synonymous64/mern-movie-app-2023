import responseHandler from "../handlers/response.handler.js";
import tmdbApi, { discoverSorts, mediaCategories } from "../lib/tmdb.js";
import favoriteModel from "../models/favorite.model.js";
import reviewModel from "../models/review.model.js";
import tokenMiddleware from "../middlewares/token.middleware.js";

// TMDB only serves pages 1..500.
const parsePage = (page) => Math.min(Math.max(parseInt(page, 10) || 1, 1), 500);

const getList = async (req, res) => {
    const { mediaType, mediaCategory } = req.params;

    if (!mediaCategories[mediaType].includes(mediaCategory)) {
        return responseHandler.notfound(res, "Unknown category");
    }

    const response = await tmdbApi.mediaList({
        mediaType,
        mediaCategory,
        page: parsePage(req.query.page)
    });

    responseHandler.ok(res, response);
};

const discover = async (req, res) => {
    const { mediaType } = req.params;
    const sort = discoverSorts.includes(req.query.sort) ? req.query.sort : "popular";
    // Comma-separated numeric genre ids only.
    const genre = /^\d+(,\d+)*$/.test(req.query.genre ?? "") ? req.query.genre : undefined;

    const response = await tmdbApi.mediaDiscover({ mediaType, genre, sort, page: parsePage(req.query.page) });
    responseHandler.ok(res, response);
};

const getGenres = async (req, res) => {
    const response = await tmdbApi.mediaGenres({ mediaType: req.params.mediaType });
    responseHandler.ok(res, response);
};

const search = async (req, res) => {
    const { mediaType } = req.params;
    const query = String(req.query.query ?? "").trim();

    if (!query) return responseHandler.ok(res, { page: 1, results: [], total_pages: 0, total_results: 0 });

    const response = await tmdbApi.mediaSearch({
        query,
        page: parsePage(req.query.page),
        mediaType: mediaType === "people" ? "person" : mediaType
    });

    responseHandler.ok(res, response);
};

const getDetail = async (req, res) => {
    const { mediaType, mediaId } = req.params;

    if (!/^\d+$/.test(mediaId)) return responseHandler.notfound(res);

    const tokenDecoded = tokenMiddleware.tokenDecode(req);

    // One TMDB round-trip (append_to_response) + DB lookups in parallel.
    const [media, favorite, reviews] = await Promise.all([
        tmdbApi.mediaDetail({ mediaType, mediaId }),
        tokenDecoded
            ? favoriteModel.findOne({ user: tokenDecoded.data, mediaType, mediaId })
            : null,
        reviewModel
            .find({ mediaType, mediaId })
            .populate("user", "displayName")
            .sort("-_id")
    ]);

    const { recommendations, "watch/providers": providers, ...detail } = media;

    responseHandler.ok(res, {
        ...detail,
        recommend: recommendations?.results ?? [],
        // Streaming / rent / buy availability per country (data by JustWatch).
        watchProviders: providers?.results ?? {},
        isFavorite: Boolean(favorite),
        favoriteId: favorite?.id ?? null,
        // Drop reviews whose author account no longer exists.
        reviews: reviews.filter((review) => review.user)
    });
};

export default { getList, getGenres, discover, search, getDetail };
