import responseHandler from "../handlers/response.handler.js";
import reviewModel from "../models/review.model.js";

const create = async (req, res) => {
    const { mediaId, mediaType, mediaTitle, mediaPoster, content } = req.body;

    const review = await reviewModel.create({
        user: req.user.id,
        mediaId,
        mediaType,
        mediaTitle,
        mediaPoster,
        content
    });

    responseHandler.created(res, {
        ...review.toJSON(),
        user: { id: req.user.id, displayName: req.user.displayName }
    });
};

const remove = async (req, res) => {
    const { deletedCount } = await reviewModel.deleteOne({
        _id: req.params.reviewId,
        user: req.user.id
    });

    if (!deletedCount) return responseHandler.notfound(res);
    responseHandler.ok(res);
};

const getReviewsOfUser = async (req, res) => {
    const reviews = await reviewModel.find({ user: req.user.id }).sort("-_id");
    responseHandler.ok(res, reviews);
};

export default { create, remove, getReviewsOfUser };
