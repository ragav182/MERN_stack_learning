const express = require("express")
const cors = require("cors")
const app = express()
const connectDB = require("./config/db")
const dotenv = require("dotenv")
const authRoutes = require("./routes/authRoutes")
const userRoutes = require("./routes/userRoutes")
const limiter = require("./middleware/ratelimitmiddleware")
const errormiddleware = require("./middleware/errorhandling")

dotenv.config()
connectDB()

const allowedOrgins = [
    "http://localhost:5173",
]
const corsOption = {
    origin: function (origin, callback) {
        if (!origin) {
            return (null, true)
        }
        if (allowedOrgins.includes(origin)) {
            callback(null, true)
        }
        else {
            callback(new error("not allowed by cors"))
        }
    },
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowHeader: ["Content-type", "Authorization"]
}

app.use(cors(corsOption))
app.use(express.json())
app.use(limiter)
app.use("/api/user", limiter, authRoutes)
app.use("/api/user", limiter, userRoutes)
app.use(errormiddleware)
app.listen(5001, () => {
    console.log("sever is runnig on port 5001")
})