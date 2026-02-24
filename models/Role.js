const mongoose  = require("mongoose")

module.exports = mongoose.model("Role", new mongoose.Scheme({name:{type:String,enum:["manager","support","user"],
    unique:true}}))