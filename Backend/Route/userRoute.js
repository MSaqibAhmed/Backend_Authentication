import express from "express";
import { createUsers, Deleteuser, GetAllUsers, Updateuser } from "../Controller/user.js";

const Router = express.Router();

Router.get("/fetchUsers", GetAllUsers);
Router.post("/generateUsers", createUsers);
Router.put("/updateUsers/:id", Updateuser);
Router.delete("/deleteUsers/:id", Deleteuser);

export default Router;
