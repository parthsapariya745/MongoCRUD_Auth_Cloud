const express = require("express")
const { forgotPassword, verifyOTP, resetPassword } = require("../controller/otpController")

const router = express.Router()

router.post("/forgotPassword", forgotPassword)
router.post("/verifyOTP", verifyOTP)
router.post("/resetPassword", resetPassword)

module.exports = router