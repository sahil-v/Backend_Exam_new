const Ticket = require("../models/Tickets")
const Log = require("../models/TicketStatusLog")


exports.createTicket = async(req,res)=>{
 const t = await Ticket.create({
  title:req.body.title,
  description:req.body.description,
  priority:req.body.priority,
  createdBy:req.user.id
 })
 res.json(t)
}
exports.getTickets = async(req,res)=>{
 if(req.user.role==="MANAGER")
 {
  return res.json(await Ticket.find())
 }

 if(req.user.role==="SUPPORT")
 {
    return res.json(await Ticket.find({assignedTo:req.user.id}))
 }

 res.json(await Ticket.find({createdBy:req.user.id}))
}
exports.assignTicket = async(req,res)=>{
    const t = await Ticket.findByIdAndUpdate(
    req.params.id,
    { assignedTo:req.body.userId },
    { new:true })
    res.json(t)
}
// exports.changeStatus = async(req,res)=>{
//     const ticket = await Ticket.findById(req.params.id)
//     const valid = {
//     OPEN:["IN_PROGRESS"],
//     IN_PROGRESS:["RESOLVED"],
//     RESOLVED:["CLOSED"]
// }
// if(!valid[ticket.status]?.includes(req.body.status))
// {
//     return res.status(400).json({error:"Invalid transition"})
// }
// await Log.create({
// ticket:ticket._id,
// oldStatus:ticket.status,
// newStatus:req.body.status,
// changedBy:req.user.id
// })
// ticket.status = req.body.status
// await ticket.save()
// res.json(ticket)
// }
exports.deleteTicket = async(req,res)=>{
await Ticket.findByIdAndDelete(req.params.id)
res.sendStatus(204)
}
