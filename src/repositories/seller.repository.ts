import { Seller } from "../models/seller.model";

export const SellerRepository = {
  findById: async (id: string) => {
    return await Seller.findById(id);
  }
};