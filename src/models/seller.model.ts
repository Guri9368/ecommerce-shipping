import mongoose from "mongoose";

const sellerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  location: {
    lat: Number,
    lng: Number
  }
});

export const Seller = mongoose.model("Seller", sellerSchema);