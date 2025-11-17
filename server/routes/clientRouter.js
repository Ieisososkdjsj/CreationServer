import { Router } from "express";
import {getClients, createClient, getOneClient, deleteClient} from "../controllers/clientController.js";

const router = Router();

router.get("/", getClients);
router.post("/", createClient);
router.get("/:id", getOneClient);
router.delete("/:id", deleteClient);

export default router;
