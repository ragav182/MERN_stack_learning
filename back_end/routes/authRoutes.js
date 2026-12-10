const express = require("express")
const router = express.Router();

const {registerUser, loginUser, getusers} = require("../controller/authController");

router.post("/register",registerUser);
router.post("/login",loginUser);



module.exports = router;