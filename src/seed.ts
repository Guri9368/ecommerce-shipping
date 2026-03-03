import mongoose from "mongoose";
import { env } from "./config/env";
import { Customer } from "./models/customer.model";
import { Seller } from "./models/seller.model";
import { Product } from "./models/product.model";
import { Warehouse } from "./models/warehouse.model";

const seedData = async () => {
  await mongoose.connect(env.MONGO_URI);

  await Customer.deleteMany({});
  await Seller.deleteMany({});
  await Product.deleteMany({});
  await Warehouse.deleteMany({});

  const seller = await Seller.create({
    name: "Nestle Seller",
    location: { lat: 12.9716, lng: 77.5946 }
  });

  const customer = await Customer.create({
    name: "Shree Kirana Store",
    phone: "9847000000",
    location: { lat: 13.0827, lng: 80.2707 }
  });

  await Product.create({
    name: "Maggie 500g",
    price: 10,
    weight: 0.5,
    sellerId: seller._id
  });

  await Warehouse.create([
    {
      name: "BLR_Warehouse",
      location: { lat: 12.99999, lng: 77.923273 }
    },
    {
      name: "MUMB_Warehouse",
      location: { lat: 19.0760, lng: 72.8777 }
    }
  ]);

  console.log("Seed data inserted successfully");
  process.exit();
};

seedData();