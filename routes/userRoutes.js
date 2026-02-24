const router = require("express").Router()
const auth = require("../middleware/auth")
const role = require("../middleware/role")
const { createUser, getUsers } = require("../controllers/userController")

router.post("/", auth, role("MANAGER"), createUser)
router.get("/", auth, role("MANAGER"), getUsers)

module.exports = router