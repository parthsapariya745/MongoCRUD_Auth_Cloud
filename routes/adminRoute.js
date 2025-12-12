const express = require("express")
const { isAuth } = require("../middleware/isAuth")
const { isAdmin } = require("../middleware/isAdmin")
const { getById, update, remove, adminLogin } = require("../controller/userController")

const router = express.Router()

router.post("/adminLogin", adminLogin)
router.get('/get/:id', isAuth, isAdmin, getById)
router.put('/update/:id', isAuth, isAdmin, update)
router.delete('/delete/:id', isAuth, isAdmin, remove)

module.exports = router