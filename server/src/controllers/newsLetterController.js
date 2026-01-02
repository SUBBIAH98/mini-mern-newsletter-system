const NewsletterService = require("../services/newsletterService");
const newsletterService = new NewsletterService();

module.exports = {
    /**
     * CREATE newsletter
     */
    createNewsletter: async (req, res) => {
        try {
            const userId = req.user.id;

            const created = await newsletterService.createNewsletterData({
                ...req.body,
                userId
            });

            res.status(201).json({ data: created });
        } catch (error) {
            console.error("Error creating newsletter:", error);
            res.status(400).json({ message: error.message });
        }
    },

    /**
     * LIST newsletters (pagination, filtering, search)
     */
    listNewsletters: async (req, res) => {
        try {
            const { page, limit, status, sortBy, order, search } = req.query;
            const userId = req.user.id;

            const result = await newsletterService.getAllNewsletters({
                userId,
                page,
                limit,
                status,
                sortBy,
                order,
                search
            });

            res.status(200).json(result);
        } catch (error) {
            console.error("Error fetching newsletters:", error);
            res.status(400).json({ message: error.message });
        }
    },

    /**
     * GET single newsletter by ID
     */
    getNewsletter: async (req, res) => {
        try {
            const { id } = req.params;
            const userId = req.user.id;

            const newsletter = await newsletterService.getNewsletterById(id, userId);
            if (!newsletter) {
                return res.status(404).json({ message: "Newsletter not found" });
            }

            res.status(200).json({ data: newsletter });
        } catch (error) {
            console.error("Error fetching newsletter:", error);
            res.status(400).json({ message: error.message });
        }
    },

    /**
     * UPDATE newsletter
     */
    updateNewsletter: async (req, res) => {
        try {
            const { id } = req.params;
            const userId = req.user.id;

            const updated = await newsletterService.updateNewsletter(
                id,
                req.body,
                userId
            );

            if (!updated) {
                return res.status(404).json({ message: "Newsletter not found" });
            }

            res.status(200).json({ data: updated });
        } catch (error) {
            console.error("Error updating newsletter:", error);
            res.status(400).json({ message: error.message });
        }
    },

    /**
     * DELETE newsletter
     */
    removeNewsletter: async (req, res) => {
        try {
            const { id } = req.params;
            const userId = req.user.id;

            const deleted = await newsletterService.deleteNewsletter(id, userId);
            if (!deleted) {
                return res.status(404).json({ message: "Newsletter not found" });
            }

            res.status(200).json({ message: "Deleted successfully" });
        } catch (error) {
            console.error("Error deleting newsletter:", error);
            res.status(400).json({ message: error.message });
        }
    }
};
