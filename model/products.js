import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  quantity: Number
});

const ProductModel = mongoose.model(
  "products",
  productSchema
);

export default ProductModel;