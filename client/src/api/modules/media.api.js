import { privateClient, publicClient, request } from "../client/client";

const mediaApi = {
    getList: ({ mediaType, mediaCategory, page = 1 }) => request(
        publicClient.get(`${mediaType}/${mediaCategory}`, { params: { page } })
    ),
    discover: ({ mediaType, genre, sort = "popular", page = 1 }) => request(
        publicClient.get(`${mediaType}/discover`, { params: { genre, sort, page } })
    ),
    // Uses the private client so the response includes the user's favourite state.
    getDetail: ({ mediaType, mediaId }) => request(
        privateClient.get(`${mediaType}/detail/${mediaId}`)
    ),
    search: ({ mediaType, query, page = 1, signal }) => request(
        publicClient.get(`${mediaType}/search`, { params: { query, page }, signal })
    )
};

export default mediaApi;
