const express = require("express");
const router = express.Router();

const newsLetterController = require("../controllers/newsLetterController");

// Middleware
const { authenticateToken } = require("../middleware/authMiddleware");

// Joi validations
const {
    validateCreateNewsletter,
    validatePutUpdateNewsletter,
    validatePatchUpdateNewsletter
} = require("../validations/newsLetterValidation");

/**
 * POST /newsletters
 * Create newsletter (authenticated user)
 */
router.post(
    "/",
    authenticateToken,
    validateCreateNewsletter,
    newsLetterController.createNewsletter
);

/**
 * GET /newsletters
 * List newsletters (own newsletters, pagination/filter optional)
 */
router.get(
    "/",
    authenticateToken,
    newsLetterController.listNewsletters
);

/**
 * GET /newsletters/:id
 * Get newsletter by ID
 */
router.get(
    "/:id",
    authenticateToken,
    newsLetterController.getNewsletter
);

/**
 * PUT /newsletters/:id
 * Update newsletter
 */
router.put(
    "/:id",
    authenticateToken,
    validatePutUpdateNewsletter,
    newsLetterController.updateNewsletter
);


router.patch(
    "/:id",
    authenticateToken,
    validatePatchUpdateNewsletter,
    newsLetterController.updateNewsletter
);


/**
 * DELETE /newsletters/:id
 * Delete newsletter
 */
router.delete(
    "/:id",
    authenticateToken,
    newsLetterController.removeNewsletter
);

module.exports = router;
