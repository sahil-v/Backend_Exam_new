const mongoose = require("mongoose")

module.exports = mongoose.model("Ticket", new mongoose.Schema({
    Title:{type:String,minlength:5},
    description:{type:String, minlength:10},
    status:{type:String,enum:["OPEN","IN_PROGRESS","RESOLVED","CLOSED"]},
    priority:{type:String,enum:["LOW","MEDIUM","HIGH"]},
    createdBy:{type:mongoose.Schema.Types.ObjectId, ref:"Users"},
    assignedto:{type:mongoose.Schema.Types.ObjectId, ref:"Users"}
},{timestamps:true}))