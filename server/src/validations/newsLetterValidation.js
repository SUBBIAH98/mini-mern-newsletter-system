const Joi = require("joi");

/**
 * CREATE Newsletter validation
 */
const createNewsletterSchema = Joi.object({
    title: Joi.string().trim().min(3).max(200).required().messages({
        "string.empty": "Title is required",
        "string.min": "Title must be at least 3 characters long",
        "any.required": "Title is required"
    }),

    content: Joi.string().trim().min(10).required().messages({
        "string.empty": "Content is required",
        "string.min": "Content must be at least 10 characters long",
        "any.required": "Content is required"
    }),

    scheduledAt: Joi.date().iso().optional().messages({
        "date.format": "Scheduled date must be a valid ISO date"
    }),

    status: Joi.string()
        .valid("DRAFT", "SCHEDULED", "SENT")
        .optional()
});

/**
 * UPDATE Newsletter validation
 */
const putNewsletterSchema = Joi.object({
    title: Joi.string().trim().min(3).max(200).required(),
    content: Joi.string().trim().min(10).required(),
    scheduledAt: Joi.date().iso().allow(null),
    status: Joi.string().valid("DRAFT", "SCHEDULED", "SENT").required()
});

const patchNewsletterSchema = Joi.object({
    title: Joi.string().trim().min(3).max(200).optional(),
    content: Joi.string().trim().min(10).optional(),
    scheduledAt: Joi.date().iso().optional(),
    status: Joi.string().valid("DRAFT", "SCHEDULED", "SENT").optional()
}).min(1);

/**
 * Generic validator middleware
 */
const validateBody = (schema) => (req, res, next) => {
    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({ message: "Request body is required" });
    }

    const { error } = schema.validate(req.body, { abortEarly: false });

    if (error) {
        const errors = error.details.map((detail) => ({
            field: detail.path[0],
            message: detail.message
        }));
        return res.status(400).json({ errors });
    }

    next();
};

module.exports = {
    validateCreateNewsletter: validateBody(createNewsletterSchema),
    validatePutUpdateNewsletter: validateBody(putNewsletterSchema),
    validatePatchUpdateNewsletter: validateBody(patchNewsletterSchema)
};
