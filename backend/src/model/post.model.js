const mongoose = require("mongoose")

const postSchema = new mongoose.Schema(

    // { timestamps: true }
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        username: {
            type: String,
            required: true,
            trim: true,
        },
        content: {
            type: String,
            required: [true, "Content is required"],
            minlength: 1,
            maxlength: 2000,
            trim: true,
        },
    },
    { timestamps: true }

);


const postModel = mongoose.model("Post", postSchema);
module.exports = postModel