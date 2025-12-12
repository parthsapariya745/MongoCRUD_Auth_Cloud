const bcryptjs = require('bcryptjs')
const User = require("../models/userModel")
const { generateToken } = require('../utils/generateToken')

exports.register = async (req, res) => {
    try {
        const { name, email, password } = req.body
        if (!name || !email || !password) {
            return res.status(404).json({ message: "All Fields are require" })
        }

        const existingUser = await User.findOne({ email })
        if (existingUser) {
            return res.status(404).json({ message: "User already register" })
        }

        if (!req.file) {
            return res.status(404).json({ message: "file is required" })
        }

        const encryptPassword = await bcryptjs.hash(password, 10)

        const userData = await User.create({
            name,
            email,
            password: encryptPassword,
            avatar: req.file.path
        })
        res.status(200).json({ message: "Registration Successfull", userData })
    } catch (error) {
        console.error("error", error);
    }
}

exports.login = async (req, res) => {
    const { email, password } = req.body
    if (!email || !password) {
        return res.status(404).json({ message: "Email and password are require" })
    }

    const user = await User.findOne({ email }).select("+password")
    if (!user) {
        return res.status(404).json({ success: false, message: "User not found" })
    }

    const isPasswordMatch = await bcryptjs.compare(password, user.password)
    if (!isPasswordMatch) {
        return res.status(404).json({ message: "password does not match" })
    }

    const token = generateToken(user._id, res)

    res.status(200).json({ success: true, message: "Login Successfull", user, token })
}

exports.getAll = async (req, res) => {
    const allUser = await User.find()
    res.status(200).json({ success: true, allUser })
}

exports.getById = async (req, res) => {
    const id = req.params.id

    const user = await User.findById(id)
    
    if (!user) {
        return res.status(404).json({ success: false, message: "User not found" })
    }

    res.status(200).json({ success: true, user })
}

exports.update = async (req, res) => {
    const { name, email } = req.body
    if (!name || !email) {
        return res.status(404).json({ success: false, message: "All Fields require" })
    }

    const id = req.params.id

    const user = await User.findByIdAndUpdate(id, { name, email }, {
        new: true,
        runValidators: true
    })
    if (!user) {
        return res.status(404).json({ success: false, message: "User not found" })
    }

    res.status(200).json({ success: true, message: "User update Successfully" })
}

exports.remove = async (req, res) => {
    const id = req.params.id

    const user = await User.findByIdAndDelete(id)
    if (!user) {
        return res.status(404).json({ success: false, message: "User not found" })
    }

    res.status(200).json({ success: true, message: "User delete Successfully" })
}

exports.adminLogin = async (req, res) => {
    const { email, password } = req.body
    if (!email || !password) {
        return res.status(404).json({ message: "Email and password are require" })
    }

    const user = await User.findOne({ email, isAdmin: true }).select("+password")
    if (!user) {
        return res.status(404).json({ success: false, message: "User not found" })
    }

    const isPasswordMatch = await bcryptjs.compare(password, user.password)
    if (!isPasswordMatch) {
        return res.status(404).json({ message: "password does not match" })
    }

    const token = generateToken(user._id, res)

    res.status(200).json({ success: true, message: "Login Successfull", user, token })
}