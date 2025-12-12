require("dotenv").config()
const app = require("./src/app")
const connectDB = require("./src/db/db")
const port = process.env.PORT || 8080
connectDB()


app.listen(port, () => {
    console.log(`server started at ${port}`);

})