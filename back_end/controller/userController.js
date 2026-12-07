const getusers =async (req,res)=>{
    try{
        const users = await users.find().select("-password")
        res.status(200).json({
            success: true,
            message: "Data fetched",
            data: users
        })
    }catch(error){
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}
module.exports = {getusers}