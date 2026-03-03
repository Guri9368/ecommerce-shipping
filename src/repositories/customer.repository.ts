import { Customer } from "../models/customer.model";

export const CustomerRepository = {
  findById: async (id: string) => {
    return await Customer.findById(id);
  }
};