const favoriteUtil = {
    find: ({ listFavorites, mediaId, mediaType }) => listFavorites?.find(
        (e) => String(e.mediaId) === String(mediaId) && (!mediaType || e.mediaType === mediaType)
    ),
    check: ({ listFavorites, mediaId, mediaType }) =>
        Boolean(favoriteUtil.find({ listFavorites, mediaId, mediaType }))
};

export default favoriteUtil;
