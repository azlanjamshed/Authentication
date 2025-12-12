
const bcrypt = require("bcrypt")
const userModel = require("../model/user.model")
const jwt = require("jsonwebtoken")


const signup = async (req, res) => {

    try {
        const { username, email, password } = req.body

        const isUserAlreadyRegister = await userModel.findOne({
            email
        })
        if (isUserAlreadyRegister) {
            return res.status(409).json({
                success: false,
                message: "user already registered"
            })
        }
        // const user = await userModel.create({ username, email, password })
        // user.password = await bcrypt.hash(password, 10)
        const user = new userModel({ username, email, password });
        user.password = await bcrypt.hash(password, 10);
        await user.save();

        res.status(201).json({
            success: true,
            message: "user registered successfully", user
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "internal server issue", error
        })

    }
}


const login = async (req, res) => {
    try {
        const { email, password } = req.body
        const user = await userModel.findOne({ email })
        const errorMsg = "Login failed. email or password is wrong"
        if (!user) {
            return res.status(401).json({
                success: false,
                message: errorMsg
            })
        }
        const isPassValid = await bcrypt.compare(password, user.password)
        if (!isPassValid) {
            return res.status(403).json({
                success: false,
                message: errorMsg
            })
        }

        const token = jwt.sign({
            email: user.email,
            _id: user._id,
            username: user.username

        },
            process.env.JWT_SECRET, {
            expiresIn: '24h'
        })
        res.status(200).json({
            success: true,
            message: "login success",
            token: token,  // Change to 'token' instead of 'jwToken'
            email,
            username: user.username,
            userId: user._id
        });
        // res.status(200).json({
        //     success: true,
        //     message: "login success",
        //     token,
        //     email,
        //     user: user.username
        // })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "internal server issue", error
        })
    }

}

const profile = async (req, res) => {
    try {
        const user = await userModel.findById(req.user._id).select("username email");
        if (!user) return res.status(404).json({ message: "User not found" });

        res.json({
            username: user.username,
            email: user.email,
        });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
}


module.exports = { signup, login, profile }