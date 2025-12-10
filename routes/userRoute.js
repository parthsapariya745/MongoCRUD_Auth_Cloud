const express = require("express")
const { register, login, getAll, getById, update, remove } = require("../controller/userController")
const upload = require("../middleware/cloud")
const { isAuth } = require("../middleware/verify")

const router = express.Router()

router.post("/register", upload.single("avatar"), register)
router.post("/login", login)
router.get("/getAll", getAll)
router.get('/get/:id', isAuth, getById)
router.put('/update/:id', isAuth, update)
router.delete('/delete/:id', isAuth, remove)

module.exports = router