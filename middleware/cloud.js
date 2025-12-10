const cloudinary = require("cloudinary").v2
const multer = require("multer")
const { CloudinaryStorage } = require("multer-storage-cloudinary")
const dotenv = require("dotenv")
dotenv.config()

cloudinary.config({
    api_key: process.env.API_KEY,
    api_secret: process.env.API_SECRET,
    cloud_name: process.env.CLOUD_NAME
})

const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folderName: "cloud", 
        allowedFormats: ["png", "jpeg", "jpg", "webp", "mp4", "pdf"]
    }
})

const upload = multer({ storage })
module.exports = upload