import { Router } from "express";
import { getOrderItems } from "../controllers/orderItemController.js";

const router = Router();

router.use("/orderItems", getOrderItems);

export default router;
