const express = require("express")
const cors = require("cors")
const connectDB = require("./config/db")
const dotenv = require("dotenv")
dotenv.config()

const authRoutes = require("./routes/authRoutes")
const userRoutes = require("./routes/userRoutes")

const errormiddleware = require("./middleware/errorhandling")
const limiter = require("./middleware/ratelimitmiddleware");
const app = express()
app.set("trust proxy", 1);

const allowedorigins = [
    "http://localhost:5173",
    process.env.FRONTEND_URL,
    "https://mern-stack-learning-ochre.vercel.app"
].filter(Boolean)

const corsOptions = {
    origin: function(origin, callback){
        if(!origin){
            return callback(null, true)
        }
        if(allowedorigins.includes(origin)){
            callback(null, true);
        }else{
            callback(new Error("Not allowed by CORS"))
        }
    },
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-type","Authorization"]
}
app.use(cors(corsOptions))
app.use(express.json())


app.use(limiter)
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use(errormiddleware)
const startServer = async () => {
    try {
        await connectDB()
        app.listen(5001, () => {
            console.log("Server is running on port 5001")
        })
    } catch (error) {
        console.error("MongoDB connection failed:", error.message)
        process.exit(1)
    }
}

startServer()
