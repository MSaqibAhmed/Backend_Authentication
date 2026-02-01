import User from "../Modal/UserModal.js"
export const createUsers = async (req, res) => {
    try {
        const { name, email, Adress } = req.body;
        const userData = new User({ name, email, Adress });
        await userData.save();
        res.status(200).json({ message: "User Created Sucessfully", userData })
    } catch {
        res.status(500).json({ message: "Unable to Create User Data" })
    }
}

export const GetAllUsers = async (req, res) => {
    try {
        const userData = await User.find();
        res.status(200).json({ message: "User Data Fetched Sucessfully", userData })
    } catch {
        res.status(500).json({ message: "Unable to Fetch User Data" })
    }
}

export const Updateuser = async (req, res) => {
    try {
        const getUser = req.params.id;
        const updateUser = await User.findByIdAndUpdate(getUser, req.body, {
            new: true
        })
        if (!updateUser) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json({ message: "User Data Updated Sucessfully", updateUser })
    } catch {
        res.status(500).json({ message: "Unable to Update User Data" })
    }
}

export const Deleteuser = async (req, res) => {
    try {
        const getUser = req.params.id;
        const Deleteuser = await User.findByIdAndDelete(getUser);
        res.status(200).json({ message: "User Data Deleted Sucessfully", Deleteuser })
    } catch {
        res.status(500).json({ message: "Unable to Delete User Data" })
    }
}