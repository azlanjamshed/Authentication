const express = require("express")
const router = express.Router()
const postModel = require("../model/post.model");
const ensureAuthentication = require("../middleware/auth.middleware");


router.post("/create", ensureAuthentication, async (req, res) => {
    try {
        const { content } = req.body;

        const newPost = await postModel.create({
            userId: req.user._id,         // from JWT middleware
            username: req.user.username, // from JWT middleware
            content
        });

        res.status(201).json({
            success: true,
            message: "Post created",
            post: newPost
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
})



module.exports = router;