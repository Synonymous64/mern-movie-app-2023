import mongoose, { Schema } from "mongoose";
import modelOptions from "./model.options.js";

const favoriteSchema = new Schema({
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    mediaType: { type: String, enum: ["tv", "movie"], required: true },
    mediaId: { type: String, required: true },
    mediaTitle: { type: String, required: true },
    mediaPoster: { type: String, default: null },
    mediaRate: { type: Number, default: 0 }
}, modelOptions);

favoriteSchema.index({ user: 1, mediaType: 1, mediaId: 1 });

export default mongoose.model("Favorite", favoriteSchema);
