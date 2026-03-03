import mongoose from "mongoose";

const warehouseSchema = new mongoose.Schema({
  name: { type: String, required: true },
  location: {
    lat: Number,
    lng: Number
  }
});

export const Warehouse = mongoose.model("Warehouse", warehouseSchema);