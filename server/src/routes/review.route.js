import express from "express";
import { body } from "express-validator";
import reviewController from "../controllers/review.controller.js";
import tokenMiddleware from "../middlewares/token.middleware.js";
import requestHandler from "../handlers/request.handler.js";

const router = express.Router({ mergeParams: true });

router.get("/", tokenMiddleware.auth, reviewController.getReviewsOfUser);

router.post(
    "/",
    tokenMiddleware.auth,
    ...requestHandler.mediaBody,
    body("content")
        .isString().withMessage("Review can not be empty")
        .trim()
        .isLength({ min: 1, max: 2000 }).withMessage("Review must be 1–2000 characters"),
    requestHandler.validate,
    reviewController.create
);

router.delete("/:reviewId", tokenMiddleware.auth, reviewController.remove);

export default router;
