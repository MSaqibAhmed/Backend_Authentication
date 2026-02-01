import mongoose, { Schema } from "mongoose";

const user= new Schema({
    name:{
        type:String
    },
    email:{
        type:String,
        unique:true
    },
    Adress:{
        type:String
    }
},{timestamps:true})

const User = mongoose.model("User",user);
export default User;