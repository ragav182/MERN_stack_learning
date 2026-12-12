const User = require("../models/user")
const bcrypt = require("bcrypt")
const dotenv = require("dotenv")
dotenv.config()

const registerUser = async (req, res,next) => {
    try {
        const { name, email, password, age } = req.body
        
        const existnguser = await User.findOne({email})
        if (existnguser) {
            return res.status(409).json({
                success: false,
                message: "email already exist",
                data: email
            })
        }

        const hasedpassword = await bcrypt.hash(password,10);
        const user = new User({
            name,
            email,
            password: hasedpassword,
            age,
            // Public registration must never grant elevated access, even if
            // the request body includes a role field.
            role: "user"
        })
        
        await user.save()
        res.status(200).json({
            success: true,
            message: "data stored successfully",
            data: {
                id: user._id,
                name: user.name,
                email: user.email,
                age: user.age,
                role: user.role
            }
        })
    }catch(error){
        if (error.name === "ValidationError"){
            return res.status(400).json({
                success: false,
                message: error.message
            })
        }
        if (error.code === 11000){
            return res.status(409).json({
                success: false,
                message: "Email not valid"
            })
        }
        next(error)
    }
}

const loginUser = async (req,res) =>{
        try{
            const {email, password}=req.body;
            const user = await User.findOne({email})
            if (!user){
                return res.status(400).json({
                    success: false,
                    message: "user not found"
                })
            }

            const validPassword = await bcrypt.compare(password,user.password)
            if (!validPassword){
                return res.status(401).json({
                    success: false,
                    message: "password not matched"
                })
            }

            const jwt=require("jsonwebtoken");
            const token = jwt.sign(
                {
                    id: user._id,
                    role: user.role
                },
                process.env.JWT_SECRET,{
                    expiresIn: "1d"
                }
            )
            return res.status(200).json({
                success: true,
                message: "login Successfully",
                token: token,
                ldata: {
                    name:user.name,
                    email:user.email,
                    id:user._id,
                    age:user.age,
                    role:user.role
                }
            })
        }catch(error){
            next(error)
    }
}


module.exports = { registerUser, loginUser}
