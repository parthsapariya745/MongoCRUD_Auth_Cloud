const express = require("express")
const { generateOTP } = require("../controller/otpController")

const router = express.Router()

router.post("/generateOTP", generateOTP)

module.exports = router