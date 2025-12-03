import express from "express";
import { deleteUser, getAllUsers, getUserById, loginUser, registerUser, updatePermissions, updateUser } from "../Controller/userController.js";

const userrouter = express.Router();

userrouter.post("/user", registerUser);
userrouter.post("/loginuser", loginUser);
userrouter.get("/alluser", getAllUsers);
userrouter.put("/updateuser/:id", updateUser);
userrouter.delete("/user/:id", deleteUser);
userrouter.put("/users/:id/permissions", updatePermissions);
userrouter.get("/user/:id", getUserById);

export default userrouter;