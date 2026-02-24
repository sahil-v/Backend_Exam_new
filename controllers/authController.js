const User = require("../models/Users")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

exports.login = async (req, res) => {
  const { email, password } = req.body

  console.log("EMAIL:", email)
  console.log("PASSWORD:", password)

  const user = await User.findOne({ email })
  console.log("USER FROM DB:", user)

  if (!user) {
    return res.status(401).json({ error: "User not found" })
  }

  const match = await bcrypt.compare(password, user.password)
  console.log("PASSWORD MATCH:", match)

  if (!match) {
    return res.status(401).json({ error: "Password incorrect" })
  }

  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  )

  res.json({ token })
}