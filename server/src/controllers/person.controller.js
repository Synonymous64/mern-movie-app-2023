import responseHandler from "../handlers/response.handler.js";
import tmdbApi from "../lib/tmdb.js";

const isValidId = (id) => /^\d+$/.test(id);

const personDetail = async (req, res) => {
    const { personId } = req.params;
    if (!isValidId(personId)) return responseHandler.notfound(res);

    responseHandler.ok(res, await tmdbApi.personDetail({ personId }));
};

const personMedias = async (req, res) => {
    const { personId } = req.params;
    if (!isValidId(personId)) return responseHandler.notfound(res);

    responseHandler.ok(res, await tmdbApi.personMedias({ personId }));
};

export default { personDetail, personMedias };
