import mongoose, { Schema } from "mongoose";
import modelOptions from "./model.options.js";

const reviewSchema = new Schema({
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    content: { type: String, required: true, trim: true, maxlength: 2000 },
    mediaType: { type: String, enum: ["tv", "movie"], required: true },
    mediaId: { type: String, required: true },
    mediaTitle: { type: String, required: true },
    mediaPoster: { type: String, default: null }
}, modelOptions);

reviewSchema.index({ mediaType: 1, mediaId: 1 });
reviewSchema.index({ user: 1 });

export default mongoose.model("Review", reviewSchema);
