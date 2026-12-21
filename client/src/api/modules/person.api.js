import { publicClient, request } from "../client/client";

const personApi = {
    detail: ({ personId }) => request(publicClient.get(`person/${personId}`)),
    medias: ({ personId }) => request(publicClient.get(`person/${personId}/medias`))
};

export default personApi;
