import { publicClient, request } from "../client/client";

const genreApi = {
    getList: ({ mediaType }) => request(publicClient.get(`${mediaType}/genres`))
};

export default genreApi;
