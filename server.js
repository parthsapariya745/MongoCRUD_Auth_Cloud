const express = require("express")
const dotenv = require("dotenv")
const { connectDB } = require("./config/db")
const userRouter = require("./routes/userRoute")
const adminRouter = require("./routes/adminRoute")
const otpRouter = require("./routes/otpRoute")
const cookieParser = require("cookie-parser")

const app = express()
app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.use(cookieParser())
app.use("/app/user", userRouter)
app.use("/app/admin", adminRouter)
app.use("/app/otp", otpRouter)

dotenv.config()

connectDB()

app.listen(process.env.PORT, () => {
    console.log(`Server running port: ${process.env.PORT}`);
})