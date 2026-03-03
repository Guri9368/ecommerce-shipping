import mongoose from "mongoose";

const customerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  location: {
    lat: Number,
    lng: Number
  }
});

export const Customer = mongoose.model("Customer", customerSchema);