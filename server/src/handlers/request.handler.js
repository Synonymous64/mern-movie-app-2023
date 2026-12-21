import { body, validationResult } from "express-validator";

const validate = (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({ status: 400, message: errors.array()[0].msg });
    }

    next();
};

// Shared validators for media-referencing payloads (favorites & reviews).
const mediaBody = [
    body("mediaType")
        .isIn(["movie", "tv"]).withMessage("mediaType is invalid"),
    body("mediaId")
        .exists({ values: "falsy" }).withMessage("mediaId is required")
        .bail()
        .customSanitizer((value) => String(value))
        .matches(/^\d+$/).withMessage("mediaId is invalid"),
    body("mediaTitle")
        .isString().withMessage("mediaTitle is required")
        .trim()
        .notEmpty().withMessage("mediaTitle is required"),
    body("mediaPoster")
        .optional({ values: "null" })
        .isString().withMessage("mediaPoster is invalid")
];

export default { validate, mediaBody };
