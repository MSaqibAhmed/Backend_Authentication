import express from 'express';
import { loginUser, resgisterUser, userProfile } from '../Controller/auth.js';

const AuthRoute=express();

AuthRoute.post("/Register",resgisterUser);
AuthRoute.post("/Login",loginUser)
AuthRoute.get("/Profile/:id",userProfile)

export default AuthRoute;