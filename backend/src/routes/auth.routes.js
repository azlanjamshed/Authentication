const express = require("express")
const router = express.Router()
const userModel = require("../model/user.model")
const { signupValidation, loginValidation } = require("../validation/AuthValidation")
const { signup, login, profile } = require("../controller/authController")
const ensureAuthentication = require("../middleware/auth.middleware")

router.post("/signup", signupValidation, signup)


router.post("/login", loginValidation, login)




router.get("/profile", ensureAuthentication, profile);


module.exports = router