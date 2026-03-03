import { Product } from "../models/product.model";

export const ProductRepository = {
  findById: async (id: string) => {
    return await Product.findById(id);
  }
};