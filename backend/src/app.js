const express = require("express")
const app = express()
const cors = require("cors")
const authRoutes = require("./routes/auth.routes")
const postRoutes = require("./routes/post.routes")
app.use(express.json())
app.use(cors())
app.use("/api/auth", authRoutes)
app.use("/api/post", postRoutes)


module.exports = app