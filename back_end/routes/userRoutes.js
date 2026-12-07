
const express = require ("express")
const router = express.Router();
const {getusers, updateuserprofile} = require("../controller/userController");
const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require ("../middleware/rolemiddleware");

router.get("/getusers",
    authmiddleware,
    authorizedrole("admin"),
    getusers
)
router.patch("/updateuser",authmiddleware,authorizedrole("admin"),updateuserprofile)

module.exports = router;
