const express = require("express")
const router = express.Router();

const {registerUser, loginUser, getusers} = require("../controller/authController");
const workRoutes = require("./workRoutes");

router.post("/register",registerUser);
router.post("/login",loginUser);

// Full work API location: /api/auth/work (protected by workRoutes middleware).
router.use("/work", workRoutes);

module.exports = router;
