import crypto from "node:crypto";
import { promisify } from "node:util";
import mongoose from "mongoose";
import modelOptions from "./model.options.js";

const pbkdf2 = promisify(crypto.pbkdf2);

// Accounts created by the original app were hashed with 1000 iterations.
// They still verify, and are transparently re-hashed at CURRENT_ITERATIONS on next sign-in.
const LEGACY_ITERATIONS = 1000;
export const CURRENT_ITERATIONS = 210_000;

const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true, trim: true },
    displayName: { type: String, required: true, trim: true },
    password: { type: String, required: true, select: false },
    salt: { type: String, required: true, select: false },
    passwordIterations: { type: Number, select: false }
}, modelOptions);

const hash = async (password, salt, iterations) =>
    (await pbkdf2(password, salt, iterations, 64, "sha512")).toString("hex");

userSchema.methods.setPassword = async function (password) {
    this.salt = crypto.randomBytes(16).toString("hex");
    this.passwordIterations = CURRENT_ITERATIONS;
    this.password = await hash(password, this.salt, CURRENT_ITERATIONS);
};

userSchema.methods.validPassword = async function (password) {
    const iterations = this.passwordIterations || LEGACY_ITERATIONS;
    const candidate = Buffer.from(await hash(password, this.salt, iterations), "hex");
    const stored = Buffer.from(this.password, "hex");
    return stored.length === candidate.length && crypto.timingSafeEqual(stored, candidate);
};

userSchema.methods.needsRehash = function () {
    return (this.passwordIterations || LEGACY_ITERATIONS) < CURRENT_ITERATIONS;
};

userSchema.set("toJSON", {
    ...modelOptions.toJSON,
    transform: (doc, obj) => {
        modelOptions.toJSON.transform(doc, obj);
        delete obj.password;
        delete obj.salt;
        delete obj.passwordIterations;
        return obj;
    }
});

export default mongoose.model("User", userSchema);
