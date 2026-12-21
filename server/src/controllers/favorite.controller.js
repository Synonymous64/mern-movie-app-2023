import responseHandler from "../handlers/response.handler.js";
import favoriteModel from "../models/favorite.model.js";

const addFavorite = async (req, res) => {
    const { mediaId, mediaType, mediaTitle, mediaPoster, mediaRate } = req.body;

    const existing = await favoriteModel.findOne({ user: req.user.id, mediaType, mediaId });
    if (existing) return responseHandler.ok(res, existing);

    const favorite = await favoriteModel.create({
        user: req.user.id,
        mediaId,
        mediaType,
        mediaTitle,
        mediaPoster,
        mediaRate
    });

    responseHandler.created(res, favorite);
};

const removeFavorite = async (req, res) => {
    const { deletedCount } = await favoriteModel.deleteOne({
        _id: req.params.favoriteId,
        user: req.user.id
    });

    if (!deletedCount) return responseHandler.notfound(res);
    responseHandler.ok(res);
};

const getFavoritesOfUser = async (req, res) => {
    const favorites = await favoriteModel.find({ user: req.user.id }).sort("-_id");
    responseHandler.ok(res, favorites);
};

export default { addFavorite, removeFavorite, getFavoritesOfUser };
