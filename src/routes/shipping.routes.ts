import { Router } from "express";
import {
  getShippingCharge,
  calculateShippingForSeller
} from "../controllers/shipping.controller";

const router = Router();

router.get("/shipping-charge", getShippingCharge);
router.post("/shipping-charge/calculate", calculateShippingForSeller);

export default router;