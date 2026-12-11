const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true,
        minlength: [3,"Name should minimum 3 characters"]
    },
    email:{
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true    
    },
    password:{
        type: String,
        required: true,
        minlength: [8,"password should minimum 8 characters"]
    },
    age:{
        type: Number,
        min: 18,
        required: true
    },
    role:{
        type: String,
        enum: ["user", "admin"],
        default:"user"
    },
    profilePhotoKey:{
        type:String,
        default: null
    }
})

module.exports=mongoose.model("User",userSchema);
