import { Request, Response, NextFunction } from "express";
import { WarehouseService } from "../services/warehouse.service";

export const getNearestWarehouse = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { sellerId } = req.query;

    if (!sellerId) {
      return res.status(400).json({ message: "sellerId is required" });
    }

    const warehouse = await WarehouseService.getNearestWarehouse(
      sellerId as string
    );

    res.status(200).json({
      warehouseId: warehouse._id,
      warehouseLocation: warehouse.location
    });
  } catch (error) {
    next(error);
  }
};