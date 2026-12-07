const getusers = async (req, res) => {
    try {
        const users = await users.find().select("-password")
        res.status(200).json({
            success: true,
            message: "Data fetched",
            data: users
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}
const updateuserprofile = async (req, res, next) => {
    try {
        const { id, name, email, age } = req.body;
        const update = {}
        if (id === undefined) {
            return res.status(400).json({
                success: false,
                message: "need id to update"
            })
        }
        if (name !== undefined) update.name = name;
        if (email !== undefined) update.email = email;
        if (age !== undefined) update.age = age;

        if (Object.keys(update).length === 0) {
            return res.status(400).json({
                success: false,
                message: "invaild fields"
            })
        }
        const updateuser = await User.findByIdAndUpdate(
            id,
            update,
            {
                new: true,
                runValidators: true
            }
        ).select("-password")
        if (!updateuser) {
            res.status(200).json({
                success: true,
                message: "User updated successfully",
                data: updateuser
            })
        }
    } catch (error) {
        next(error)
    }
}

module.exports = { getusers, updateuserprofile }