import { CustomerRepository } from "../repositories/customer.repository";
import { ProductRepository } from "../repositories/product.repository";
import { WarehouseRepository } from "../repositories/warehouse.repository";
import { calculateDistance } from "../utils/haversine";
import { getTransportRate } from "../utils/transport.util";

export const ShippingService = {
  getShippingCharge: async (
    warehouseId: string,
    customerId: string,
    productId: string,
    deliverySpeed: string
  ) => {
    const warehouse = await WarehouseRepository.findById(warehouseId);
    if (!warehouse) throw new Error("Warehouse not found");

    const customer = await CustomerRepository.findById(customerId);
    if (!customer) throw new Error("Customer not found");

    const product = await ProductRepository.findById(productId);
    if (!product) throw new Error("Product not found");

    const distance = calculateDistance(
      warehouse.location.lat,
      warehouse.location.lng,
      customer.location.lat,
      customer.location.lng
    );

    const rate = getTransportRate(distance);

    let shippingCharge = distance * rate * product.weight;

    if (deliverySpeed === "express") {
      shippingCharge += product.weight * 1.2;
    }

    shippingCharge += 10; // standard courier charge

    return Number(shippingCharge.toFixed(2));
  }
};