import express from "express"
import { addToCart, clearCart, getCart } from "../controller/cart.js";
import { checkAuth } from "../middlewares/checkAuth.js";

const router =express.Router();

router.get("/",checkAuth,getCart)
router.post("/:id",checkAuth, addToCart)
router.delete("/",checkAuth, clearCart)

export default router;