const mongoose = require("mongoose");
const { Schema } = mongoose;

const newsletterSchema = new Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
            maxlength: 200
        },
        content: {
            type: String,
            required: true
        },
        status: {
            type: String,
            enum: ["DRAFT", "SCHEDULED", "SENT"],
            default: "DRAFT"
        },
        scheduledAt: {
            type: Date,
            default: null
        },
        userId: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true
        }
    },
    {
        timestamps: true
    }
);

// Index for faster queries
newsletterSchema.index({ userId: 1, createdAt: -1 });

const Newsletter =
  mongoose.models.Newsletter ||
  mongoose.model("Newsletter", newsletterSchema);


// Create
const createNewsletter = (values) => Newsletter.create(values);

// Read (All)
const findAllNewsletters = (dynamicFields = {}) =>
    Newsletter.find(dynamicFields)
        .sort({ _id: -1 })
        .populate("userId", "name email");

// Read (One)
const findOneNewsletter = (dynamicFields) =>
    Newsletter.findOne(dynamicFields)
        .populate("userId", "name email");

// Update
const findAndUpdateNewsletter = (filter, updateValues) =>
    Newsletter.findOneAndUpdate(filter, updateValues, { new: true });

// Delete
const deleteNewsletter = (dynamicFields) =>
    Newsletter.deleteOne(dynamicFields);

module.exports = {
    Newsletter,
    createNewsletter,
    findAllNewsletters,
    findOneNewsletter,
    findAndUpdateNewsletter,
    deleteNewsletter
};
