const mongoose = require("mongoose")

module.exports = mongoose.model("TicketSatusLog",new mongoose.Schema({
    ticket:{type:mongoose.Schema.Types.ObjectId,ref : "Tickets"},
    oldstatus:String,
    newstatus:String,
    changedBy:{type:mongoose.Schema.Types.ObjectId, ref:"Users"},
    changedAt:{type:Date,default:Date.now}
}))