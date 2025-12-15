const OTP = require("../models/otpModel")
const bcryptjs = require('bcryptjs')
const User = require("../models/userModel")
const { sendEmail } = require("../utils/sendEmail")

exports.forgotPassword = async (req, res) => {
    try {
        const { email } = req.body
        if (!email) {
            return res.status(404).json({ success: false, message: "Email is incorrect" })
        }

        const otp = Math.floor(100000 + Math.random() * 900000).toString()
        const hashedOTP = await bcryptjs.hash(otp, 10)

        await OTP.findOneAndUpdate(
            { email },
            {
                otp: hashedOTP,
                expireAt: Date.now() + 10 * 60 * 1000
            },
            { upsert: true }
        )

        await sendEmail(email, "OTP", `OTP is ${otp}`)

        res.status(200).json({ success: true, message: "OTP Sent to your email" })
    } catch (error) {
        return res.status(500).json({ success: false, message: "Generate OTP error", error })
    }
}

exports.verifyOTP = async (req, res) => {
    try {
        const { email, otp } = req.body
        if (!email || !otp) {
            return res.status(404).json({ success: false, message: "Email and OTP are required" })
        }

        const otpData = await OTP.findOne({ email })
        if (!otpData) {
            return res.status(404).json({ success: false, message: "OTP not found" })
        }

        if (otpData.expireAt < Date.now()) {
            await OTP.deleteOne({ email })
            return res.status(404).json({ success: false, message: "OTP has been expired" })
        }

        const isOTP = await bcryptjs.compare(
            otp.toString(),
            otpData.otp
        )

        if (!isOTP) {
            return res.status(404).json({ success: false, message: "Invalid OTP" })
        }

        await OTP.deleteOne({ email })

        res.status(200).json({ success: true, message: "OTP Successfully Verified" })
    } catch (error) {
        return res.status(500).json({ success: false, message: "Verify OTP error", error })
    }
}

exports.resetPassword = async (req, res) => {
    try {
        const { email, newPassword, confirmPassword } = req.body
        if (!email || !newPassword || !confirmPassword) {
            return res.status(404).json({ success: false, message: "email and password are require" })
        }

        if (newPassword !== confirmPassword) {
            return res.status(404).json({ success: false, message: "New password and confirm password do not match" });
        }

        const user = await User.findOne({ email })
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" })
        }

        const hashedPassword = await bcryptjs.hash(newPassword, 10)
        user.password = hashedPassword
        await user.save()

        return res.status(200).json({ success: true, message: "Password reset successfully" });
    } catch (error) {
        return res.status(500).json({ success: false, message: "Reset Password error", error })
    }
}