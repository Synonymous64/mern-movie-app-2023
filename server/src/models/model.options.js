const transform = (_, obj) => {
    // Documents created before timestamps were enabled have no createdAt;
    // derive it from the ObjectId so the client can always show a date.
    if (!obj.createdAt && obj._id?.getTimestamp) obj.createdAt = obj._id.getTimestamp();
    delete obj._id;
    return obj;
};

const modelOptions = {
    toJSON: { virtuals: true, transform },
    toObject: { virtuals: true, transform },
    versionKey: false,
    timestamps: true
};

export default modelOptions;
