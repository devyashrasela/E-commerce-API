import express from "express";
import UserController from "./user.controller.js";
import upload from "../../middlewares/fileupload.middleware.js";

const router = express.Router();

const userController = new UserController();

router.post("/register",
    userController.signUp
);
router.post("/login",
    userController.signIn
);

export default router; 