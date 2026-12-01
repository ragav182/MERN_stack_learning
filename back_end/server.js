const express = require("express")
const cors = require("cors")
const app = express()
const connectDB = require("./config/db")
const dotenv = require("dotenv")
const userRoutes = require("./routes/userRoutes")

dotenv.config()
connectDB()

app.use(cors())
app.use(express.json())
app.use("/api/user", userRoutes)
app.listen(5001,()=>{
    console.log("sever is runnig on port 5001")
})