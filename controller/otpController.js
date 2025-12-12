const OTP = require("../models/otpModel")
const { sendEmail } = require("../utils/sendEmail")

exports.generateOTP = async (req, res) => {
    try {
        const { email } = req.body
        if (!email) {
            return res.status(404).json({ success: false, message: "Email is incorrect" })
        }

        const otp = Math.floor(100000 + Math.random() * 900000)

        await OTP.create({
            email, otp,
            expireAt: Date.now() + 10 * 60 * 1000
        })

        await sendEmail(email, "OTP", `OTP is ${otp}`)

        res.status(200).json({ success: true, message: "OTP Sent to your email" })
    } catch (error) {
        return res.status(500).json({ success: false, message: "Generate OTP error", error })
    }
}