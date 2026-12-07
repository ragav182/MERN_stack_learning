const User = require("../models/user")
const bcrypt = require("bcrypt")
const dotenv = require("dotenv")
dotenv.config()

const registerUser = async (req, res) => {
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
        const user = await User({
            name,
            email,
            password: hasedpassword,
            age
        })
        
        await user.save()
        res.status(200).json({
            success: true,
            message: "data stored successfully",
            data: user
        })
    }catch(error){
        if (error.message === "Validation Error"){
            return res.status(400).json({
                succes: false,
                message: error.message
            })
        }
        if (error.code === 11000){
            return res.status(409).json({
                success: false,
                message: "Email not valid"
            })
        }
        res.status(500).json({
            success: false,
            message: "registration failed",
            data: error
        })
    }
    
}

    const loginuser = async (req,res) =>{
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
                return res.status(200).json({
                    success: false,
                    message: "password not matched"
                })
            }

            const jwt=require("jsonwebtoken");
            const token = jwt.sign(
                {
                    id: user._id,
                    role: "user"
                },
                process.env.JWT_SECRET,{
                    expiresIn: "1d"
                }
            )
            console.log(token)
            
            return res.status(200).json({
                success: true,
                message: "login Successfully",
                token: token,
                ldata: {
                    name:user.name,
                    email:user.email,
                    id:user._id,
                    password:user.password,
                    age:user.age
                }
            })
        }catch(error){
            return res.status(500).json({
                success: false,
                message: "login failed"
            })
        }
    }
    

module.exports = { registerUser, loginuser}
