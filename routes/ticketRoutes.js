const router = require("express").Router()
const auth = require("../middleware/auth")
const role = require("../middleware/role")
const t = require("../controllers/ticketController")

router.post("/", auth,t.createTicket)
router.get("/", auth, t.getTickets)

router.patch("/:id/assign", auth, role("MANAGER","SUPPORT"), t.assignTicket)
router.delete("/:id", auth, role("MANAGER"), t.deleteTicket)


module.exports = router 
