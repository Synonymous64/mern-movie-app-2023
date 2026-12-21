import jsonwebtoken from "jsonwebtoken";
import responseHandler from "../handlers/response.handler.js";
import userModel from "../models/user.model.js";

const tokenDecode = (req) => {
    const bearerHeader = req.headers.authorization;
    if (!bearerHeader?.startsWith("Bearer ")) return false;

    try {
        return jsonwebtoken.verify(bearerHeader.slice(7), process.env.TOKEN_SECRET);
    } catch {
        return false;
    }
};

const auth = async (req, res, next) => {
    const tokenDecoded = tokenDecode(req);
    if (!tokenDecoded) return responseHandler.unauthorize(res);

    const user = await userModel.findById(tokenDecoded.data);
    if (!user) return responseHandler.unauthorize(res);

    req.user = user;
    next();
};

export default { auth, tokenDecode };
