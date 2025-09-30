import express from "express";
import CartController from "./cart.controller.js";

const router = express.Router();

const cartController = new CartController();

router.post("/",cartController.add);
router.post("/delete",cartController.delete);
router.get("/items",cartController.get);

export default router; 