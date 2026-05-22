import express from "express";
import orderController from "../controller/orders.js";

const router = express.Router();

router.post(
  "/",
  orderController.createOrder
);
router.put(
  "/:orderId",
  orderController.updateOrder
);

export default router;