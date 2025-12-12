exports.isAdmin = async (req, res, next) => {
    try {
        const user = req.user

        if (!user || !user.isAdmin) {
            return res.status(404).json({ success: false, message: "You are not admin || Authorized" })
        }
        next()
    } catch (error) {
        res.status(500).json({ success: false, message: "Admin error", error })
    }
}