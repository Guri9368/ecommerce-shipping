import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: Number,
  weight: Number,
  sellerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Seller"
  }
});

export const Product = mongoose.model("Product", productSchema);