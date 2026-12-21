import { privateClient, request } from "../client/client";

const reviewApi = {
    add: ({ mediaId, mediaType, mediaTitle, mediaPoster, content }) => request(
        privateClient.post("reviews", { mediaId, mediaType, mediaTitle, mediaPoster, content })
    ),
    remove: ({ reviewId }) => request(privateClient.delete(`reviews/${reviewId}`)),
    getList: () => request(privateClient.get("reviews"))
};

export default reviewApi;
