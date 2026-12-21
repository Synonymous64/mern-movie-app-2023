import { privateClient, request } from "../client/client";

const favoriteApi = {
    getList: () => request(privateClient.get("user/favorites")),
    add: ({ mediaId, mediaType, mediaTitle, mediaPoster, mediaRate }) => request(
        privateClient.post("user/favorites", { mediaId, mediaType, mediaTitle, mediaPoster, mediaRate })
    ),
    remove: ({ favoriteId }) => request(privateClient.delete(`user/favorites/${favoriteId}`))
};

export default favoriteApi;
