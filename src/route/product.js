import express from "express";
import { addProduct, deleteProduct, getAllProduct, getSingleProduct, updateProduct } from "../controller/product.js";
import { checkAuth } from "../middlewares/checkAuth.js";
import { checkRole } from "../middlewares/checkRole.js"
import { uploads } from "../utils/multer.js";
import { addProductSchema, updateProductSchema } from "../validators/product.js";

const router = express.Router();

router.post("/", checkAuth, uploads.single('image'), addProductSchema, addProduct);
router.get("/", getAllProduct);
router.get("/:id", getSingleProduct);
router.patch("/:id", updateProductSchema , updateProduct)
router.delete("/:id",checkAuth, deleteProduct)

export default router;