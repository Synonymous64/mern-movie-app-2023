import "dotenv/config";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import mongoose from "mongoose";
import { rateLimit } from "express-rate-limit";
import routes from "./src/routes/index.js";
import responseHandler from "./src/handlers/response.handler.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const missing = ["MONGODB_URL", "TOKEN_SECRET", "TMDB_KEY"].filter((key) => !process.env[key]);
if (missing.length) {
    console.error(`Missing required environment variables: ${missing.join(", ")}`);
    process.exit(1);
}

const app = express();

// Render (and most PaaS) terminate TLS at a proxy; trust it so req.ip / rate limiting work.
app.set("trust proxy", 1);

app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            "img-src": ["'self'", "data:", "https://image.tmdb.org", "https://img.youtube.com", "https://i.ytimg.com"],
            "frame-src": ["https://www.youtube.com", "https://www.youtube-nocookie.com"],
            // Only force HTTPS sub-resources in production, so plain-HTTP local runs work.
            "upgrade-insecure-requests": process.env.NODE_ENV === "production" ? [] : null,
        },
    },
    crossOriginEmbedderPolicy: false,
}));
app.use(compression());

// Auth uses a Bearer token (no cookies), so allowing any origin is safe by default.
// Set CORS_ORIGIN (comma separated) to lock it down when the client is hosted elsewhere.
const corsOrigin = process.env.CORS_ORIGIN
    ? process.env.CORS_ORIGIN.split(",").map((o) => o.trim()).filter(Boolean)
    : true;
app.use(cors({ origin: corsOrigin }));

app.use(express.json({ limit: "100kb" }));
app.use(express.urlencoded({ extended: false }));

app.use("/api", rateLimit({
    windowMs: 60 * 1000,
    limit: 300,
    standardHeaders: "draft-8",
    legacyHeaders: false,
}));

app.use("/api/v1", routes);
app.use("/api", (req, res) => responseHandler.notfound(res));

// Serve the built React client (client/dist) from the same service in production.
const clientDist = path.resolve(__dirname, "../client/dist");
const clientIndex = path.join(clientDist, "index.html");
if (fs.existsSync(clientIndex)) {
    app.use("/assets", express.static(path.join(clientDist, "assets"), {
        immutable: true,
        maxAge: "1y",
    }));
    app.use(express.static(clientDist, { index: false, maxAge: "1h" }));
    // SPA fallback: let React Router handle every other GET.
    app.use((req, res, next) => {
        if (req.method !== "GET" && req.method !== "HEAD") return next();
        res.set("Cache-Control", "no-cache");
        res.sendFile(clientIndex);
    });
}

// Express 5 forwards rejected promises from async handlers here.
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
    if (err?.response?.status === 404 || err?.name === "CastError") {
        return responseHandler.notfound(res);
    }
    if (err?.type === "entity.parse.failed") {
        return responseHandler.badrequest(res, "Invalid JSON body");
    }
    console.error(err);
    if (res.headersSent) return;
    responseHandler.error(res);
});

const port = process.env.PORT || 5000;
const server = http.createServer(app);

try {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log("MongoDB connected");
    server.listen(port, () => console.log(`Server listening on port ${port}`));
} catch (err) {
    console.error("Failed to connect to MongoDB", err);
    process.exit(1);
}

// Render sends SIGTERM on deploys/restarts: finish in-flight requests, then exit.
const shutdown = (signal) => {
    console.log(`${signal} received, shutting down`);
    server.close(async () => {
        await mongoose.disconnect();
        process.exit(0);
    });
    setTimeout(() => process.exit(1), 10_000).unref();
};
process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
