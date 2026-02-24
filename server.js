require("dotenv").config()
const express = require("express")
const connectDB = require("./db/db")

const authRoutes = require("./routes/authRoutes")
const userRoutes = require("./routes/userRoutes")

connectDB()

const app = express()
app.use(express.json())

app.use("/auth", authRoutes)
app.use("/users", userRoutes)

app.listen(3000, () => {
  console.log("Server Started at 3000")
})