import express from "express";
import productController from "../controller/products.js";

const router = express.Router();

router.get(
  "/",
  productController.getProducts
);

export default router;