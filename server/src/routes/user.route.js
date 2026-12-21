import express from "express";
import { body } from "express-validator";
import { rateLimit } from "express-rate-limit";
import favoriteController from "../controllers/favorite.controller.js";
import userController from "../controllers/user.controller.js";
import requestHandler from "../handlers/request.handler.js";
import tokenMiddleware from "../middlewares/token.middleware.js";

const router = express.Router();

// Slow down credential stuffing / brute force on auth endpoints.
const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 20,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: { status: 429, message: "Too many attempts, please try again later" }
});

const password = (field, label) => body(field)
    .isString().withMessage(`${label} is required`)
    .isLength({ min: 8, max: 128 }).withMessage(`${label} must be at least 8 characters`);

const matches = (field, other, message) => body(field).custom((value, { req }) => {
    if (value !== req.body[other]) throw new Error(message);
    return true;
});

router.post(
    "/signup",
    authLimiter,
    body("username")
        .isString().withMessage("Username is required")
        .trim()
        .isLength({ min: 3, max: 30 }).withMessage("Username must be 3–30 characters")
        .matches(/^[a-zA-Z0-9_.]+$/).withMessage("Username may only contain letters, numbers, _ and ."),
    body("displayName")
        .isString().withMessage("Display name is required")
        .trim()
        .isLength({ min: 2, max: 40 }).withMessage("Display name must be 2–40 characters"),
    password("password", "Password"),
    matches("confirmPassword", "password", "Passwords do not match"),
    requestHandler.validate,
    userController.signup
);

router.post(
    "/signin",
    authLimiter,
    body("username")
        .isString().withMessage("Username is required")
        .trim()
        .notEmpty().withMessage("Username is required"),
    body("password")
        .isString().withMessage("Password is required")
        .notEmpty().withMessage("Password is required"),
    requestHandler.validate,
    userController.signin
);

router.put(
    "/update-password",
    tokenMiddleware.auth,
    body("password").isString().notEmpty().withMessage("Current password is required"),
    password("newPassword", "New password"),
    matches("confirmNewPassword", "newPassword", "Passwords do not match"),
    requestHandler.validate,
    userController.updatePassword
);

router.get("/info", tokenMiddleware.auth, userController.getInfo);

router.get("/favorites", tokenMiddleware.auth, favoriteController.getFavoritesOfUser);

router.post(
    "/favorites",
    tokenMiddleware.auth,
    ...requestHandler.mediaBody,
    body("mediaRate").optional({ values: "null" }).isFloat({ min: 0, max: 10 }).toFloat(),
    requestHandler.validate,
    favoriteController.addFavorite
);

router.delete("/favorites/:favoriteId", tokenMiddleware.auth, favoriteController.removeFavorite);

export default router;
