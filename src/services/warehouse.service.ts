import { SellerRepository } from "../repositories/seller.repository";
import { WarehouseRepository } from "../repositories/warehouse.repository";
import { calculateDistance } from "../utils/haversine";

export const WarehouseService = {
  getNearestWarehouse: async (sellerId: string) => {
    const seller = await SellerRepository.findById(sellerId);
    if (!seller) {
      throw new Error("Seller not found");
    }

    const warehouses = await WarehouseRepository.findAll();
    if (!warehouses.length) {
      throw new Error("No warehouses available");
    }

    let nearestWarehouse = warehouses[0];
    let minDistance = Infinity;

    for (const warehouse of warehouses) {
      const distance = calculateDistance(
        seller.location.lat,
        seller.location.lng,
        warehouse.location.lat,
        warehouse.location.lng
      );

      if (distance < minDistance) {
        minDistance = distance;
        nearestWarehouse = warehouse;
      }
    }

    return nearestWarehouse;
  }
};