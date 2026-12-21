import express from "express";
import mongoose from "mongoose";
import userRoute from "./user.route.js";
import mediaRoute from "./media.route.js";
import personRoute from "./person.route.js";
import reviewRoute from "./review.route.js";
import responseHandler from "../handlers/response.handler.js";

const router = express.Router();

// Used by Render's health check.
router.get("/health", (req, res) => {
    const dbConnected = mongoose.connection.readyState === 1;
    res.status(dbConnected ? 200 : 503).json({ status: dbConnected ? "ok" : "degraded", dbConnected });
});

router.use("/user", userRoute);
router.use("/person", personRoute);
router.use("/reviews", reviewRoute);
router.use(
    "/:mediaType",
    (req, res, next) => {
        const { mediaType } = req.params;
        // "people" is only valid for search (e.g. /people/search).
        const valid = ["movie", "tv"].includes(mediaType) || (mediaType === "people" && req.path === "/search");
        return valid ? next() : responseHandler.notfound(res);
    },
    mediaRoute
);

export default router;
