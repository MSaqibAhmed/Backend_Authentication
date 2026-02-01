import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import Router from './Route/userRoute.js';
import AuthRoute from './Route/authRoute.js';

const app = express();
const Port= 9027;

app.use(express.json())
app.use(cors())
app.use("/api",Router)
app.use("/auth",AuthRoute)

mongoose.connect("mongodb://localhost:27017/FitnessTracker").then(()=>{
    console.log("Database Connected Sucessfully");
}).catch((err)=>{
    console.log("Database Connection Failed",err)
})

app.listen(Port,(req,res)=>{
    console.log(`http://localhost:${Port}`)
})