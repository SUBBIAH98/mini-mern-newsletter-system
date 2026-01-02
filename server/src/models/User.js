const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            maxlength: 100
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
            maxlength: 150,
            match: [/^\S+@\S+\.\S+$/, "Please use a valid email address"]
        },
        password: {
            type: String,
            required: true,
            minlength: 6
        }
    },
    {
        timestamps: true
    }
);

userSchema.index({ email: 1 }, { unique: true });

const User =
    mongoose.models.User ||
    mongoose.model("User", userSchema);


// Create
const createUser = (values) => User.create(values);

// Read
const findAllUsers = (dynamicFields = {}) =>
    User.find(dynamicFields).sort({ _id: -1 });

const findOneUser = (dynamicFields) =>
    User.findOne(dynamicFields);

// Update
const findAndUpdateUser = (filter, updateValues) =>
    User.findOneAndUpdate(filter, updateValues, { new: true });

// Delete
const deleteUser = (dynamicFields) =>
    User.deleteOne(dynamicFields);

// ───────────── Export ─────────────
module.exports = {
    User,
    createUser,
    findAllUsers,
    findOneUser,
    findAndUpdateUser,
    deleteUser
};
