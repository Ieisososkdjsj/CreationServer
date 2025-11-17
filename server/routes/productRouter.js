import { Router } from "express";
import { getProducts, updateProduct } from "../controllers/productController.js";

const router = Router();

router.use("/products", getProducts);
router.put("/:id", updateProduct);

export default router;
