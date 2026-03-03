import { Router } from "express";
import { getNearestWarehouse } from "../controllers/warehouse.controller";

const router = Router();

router.get("/nearest", getNearestWarehouse);

export default router;