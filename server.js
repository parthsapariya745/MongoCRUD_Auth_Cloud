const express = require("express")
const dotenv = require("dotenv")
const { connectDB } = require("./config/db")
const router = require("./routes/userRoute")
const cookieParser = require("cookie-parser")

const app = express()
app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.use(cookieParser())
app.use("/app/crud", router)

dotenv.config()

connectDB()

app.listen(process.env.PORT, () => {
    console.log(`Server running port: ${process.env.PORT}`);
})