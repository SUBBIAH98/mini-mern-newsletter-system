const {
  Newsletter,
  createNewsletter,
  findOneNewsletter,
  findAndUpdateNewsletter,
  deleteNewsletter
} = require("../models/Newsletter");

module.exports = class NewsletterService {

  /**
   * Create a newsletter
   */
  async createNewsletterData(data) {
    try {
      return await createNewsletter(data);
    } catch (error) {
      console.error("Error creating newsletter:", error);
      throw new Error(error.message);
    }
  }

  /**
   * Get all newsletters with:
   * - Pagination
   * - Filtering (status)
   * - Sorting (createdAt)
   * - Search (title, content)
   */
  async getAllNewsletters({
    userId,
    page = 1,
    limit = 10,
    status,
    sortBy = "createdAt",
    order = "DESC",
    search
  } = {}) {
    try {
      const skip = (Number(page) - 1) * Number(limit);

      const filter = { userId };

      /** -------- FILTERING -------- */
      if (status) filter.status = status;

      /** -------- SEARCH -------- */
      if (search) {
        filter.$or = [
          { title: { $regex: search, $options: "i" } },
          { content: { $regex: search, $options: "i" } }
        ];
      }

      /** -------- SORTING -------- */
      const sort = {};
      sort[sortBy] = order.toUpperCase() === "ASC" ? 1 : -1;

      const [total, data] = await Promise.all([
        Newsletter.countDocuments(filter),
        Newsletter.find(filter)
          .sort(sort)
          .skip(skip)
          .limit(Number(limit))
      ]);

      return {
        total,
        page: Number(page),
        limit: Number(limit),
        data
      };
    } catch (error) {
      console.error("Error fetching newsletters:", error);
      throw new Error(error.message);
    }
  }

  /**
   * Get newsletter by ID
   */
  async getNewsletterById(id, userId) {
    try {
      return await findOneNewsletter({ _id: id, userId });
    } catch (error) {
      console.error("Error fetching newsletter by ID:", error);
      throw new Error(error.message);
    }
  }

  /**
   * Update newsletter
   */
  async updateNewsletter(id, updates, userId) {
    try {
      const newsletter = await findOneNewsletter({ _id: id, userId });
      if (!newsletter) return null;

      await findAndUpdateNewsletter(
        { _id: id, userId },
        updates
      );

      return await findOneNewsletter({ _id: id, userId });
    } catch (error) {
      console.error("Error updating newsletter:", error);
      throw new Error(error.message);
    }
  }

  /**
   * Delete newsletter
   */
  async deleteNewsletter(id, userId) {
    try {
      const newsletter = await findOneNewsletter({ _id: id, userId });
      if (!newsletter) return false;

      await deleteNewsletter({ _id: id, userId });
      return true;
    } catch (error) {
      console.error("Error deleting newsletter:", error);
      throw new Error(error.message);
    }
  }
};
