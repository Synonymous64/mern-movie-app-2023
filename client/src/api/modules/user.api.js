import { privateClient, publicClient, request } from "../client/client";

const userApi = {
    signin: ({ username, password }) => request(
        publicClient.post("user/signin", { username, password })
    ),
    signup: ({ username, password, confirmPassword, displayName }) => request(
        publicClient.post("user/signup", { username, password, confirmPassword, displayName })
    ),
    getInfo: () => request(privateClient.get("user/info")),
    passwordUpdate: ({ password, newPassword, confirmNewPassword }) => request(
        privateClient.put("user/update-password", { password, newPassword, confirmNewPassword })
    )
};

export default userApi;
