const User = require("../models/Users")
const bcrypt = require("bcryptjs")

exports.createUser = async (req, res) => {
  const hashpass = await bcrypt.hash(req.body.password, 10)

  const user = await User.create({
    name: req.body.name,
    email: req.body.email,
    password: hashpass,
    role: req.body.role
  })

  res.json(user)
}

exports.getUsers = async (req, res) => {
  res.json(await User.find().select("-password"))
}