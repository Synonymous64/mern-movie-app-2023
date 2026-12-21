import userModel from "../models/user.model.js";
import responseHandler from "../handlers/response.handler.js";
import { signToken } from "../lib/token.js";

const signup = async (req, res) => {
    const { username, password, displayName } = req.body;

    if (await userModel.exists({ username })) {
        return responseHandler.badrequest(res, "Username is already taken");
    }

    const user = new userModel({ username, displayName });
    await user.setPassword(password);
    await user.save();

    responseHandler.created(res, { token: signToken(user.id), ...user.toJSON() });
};

const signin = async (req, res) => {
    const { username, password } = req.body;

    const user = await userModel.findOne({ username }).select("+password +salt +passwordIterations");

    // Same message for both cases so usernames can't be enumerated.
    if (!user || !(await user.validPassword(password))) {
        return responseHandler.badrequest(res, "Invalid username or password");
    }

    if (user.needsRehash()) {
        await user.setPassword(password);
        await user.save();
    }

    responseHandler.ok(res, { token: signToken(user.id), ...user.toJSON() });
};

const updatePassword = async (req, res) => {
    const { password, newPassword } = req.body;

    const user = await userModel.findById(req.user.id).select("+password +salt +passwordIterations");
    if (!user) return responseHandler.unauthorize(res);

    if (!(await user.validPassword(password))) {
        return responseHandler.badrequest(res, "Current password is incorrect");
    }

    await user.setPassword(newPassword);
    await user.save();

    responseHandler.ok(res);
};

const getInfo = async (req, res) => responseHandler.ok(res, req.user);

export default { signup, signin, getInfo, updatePassword };
