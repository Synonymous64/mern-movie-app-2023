import jsonwebtoken from "jsonwebtoken";

export const signToken = (userId) => jsonwebtoken.sign(
    { data: userId },
    process.env.TOKEN_SECRET,
    { expiresIn: process.env.TOKEN_EXPIRES_IN || "7d" }
);
