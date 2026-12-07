const express = require ("express")
const router = express.Router();
const {getusers} = require("../controller/userController");
const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require ("../middleware/rolemiddleware");

router.get("/getusers",
    authmiddleware,
    authorizedrole("admin"),
    getusers
)

 module.exports = router;