import { Router } from "express";
import {getOrders, updateStatusOrder,} from "../controllers/orderController.js";

const router = Router();

router.use("/orders", getOrders);
router.put("/:id/status", updateStatusOrder);

export default router;
