import Auth from "../Modal/AuthModal.js";
import bcrypt from "bcryptjs";

// const Secret_Key="Authentication";

export const resgisterUser = async (req,res)=>{
    try{
        const{username,email,password}=req.body;
        const hashedpassword=await bcrypt.hash(password,12)
       
      const user= await Auth.create({
          username,
          email,
          password:hashedpassword
        })
        res.status(200).json({message:"User Registered Sucessfully",user})
    }
    catch{
        res.status(500).json({message:"Unable to Register User"})
    }
}

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await Auth.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User Not Found" });
    }
    const matchPassword= await bcrypt.compare(password,user.password);
    if(!matchPassword){
      return res.status(400).json({ message: "Invalid Password" });
    }
    console.log(password)
    console.log(user.password)

    res.status(200).json({message: "Login Successful",user});

  } catch (err) {
    res.status(500).json({ message: "Unable to Login User", error: err });
  }
};

export const userProfile=async(req,res)=>{
    try{
      const{id}=req.params;
      const user=await Auth.findById(id);
      if(!user){
        return res.status(404).json({message:"User Not Found"})
      }
      res.status(200).json({user});
    }catch{
      res.status(500).json({message:"Unable to Fetch User Profile"})
    }
}
