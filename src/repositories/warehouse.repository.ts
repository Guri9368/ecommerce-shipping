import { Warehouse } from "../models/warehouse.model";

export const WarehouseRepository = {
  findAll: async () => {
    return await Warehouse.find();
  },

  findById: async (id: string) => {
    return await Warehouse.findById(id);
  }
};