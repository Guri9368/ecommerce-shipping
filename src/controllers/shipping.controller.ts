import { Request, Response, NextFunction } from "express";
import { WarehouseService } from "../services/warehouse.service";
import { ShippingService } from "../services/shipping.service";

export const getShippingCharge = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { warehouseId, customerId, productId, deliverySpeed } = req.query;

    if (!warehouseId || !customerId || !productId || !deliverySpeed) {
      return res.status(400).json({ message: "Missing required parameters" });
    }

    const charge = await ShippingService.getShippingCharge(
      warehouseId as string,
      customerId as string,
      productId as string,
      deliverySpeed as string
    );

    res.status(200).json({ shippingCharge: charge });
  } catch (error) {
    next(error);
  }
};

export const calculateShippingForSeller = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { sellerId, customerId, productId, deliverySpeed } = req.body;

    if (!sellerId || !customerId || !productId || !deliverySpeed) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const nearestWarehouse =
      await WarehouseService.getNearestWarehouse(sellerId);

    const charge = await ShippingService.getShippingCharge(
      nearestWarehouse._id.toString(),
      customerId,
      productId,
      deliverySpeed
    );

    res.status(200).json({
      shippingCharge: charge,
      nearestWarehouse: {
        warehouseId: nearestWarehouse._id,
        warehouseLocation: nearestWarehouse.location
      }
    });
  } catch (error) {
    next(error);
  }
};