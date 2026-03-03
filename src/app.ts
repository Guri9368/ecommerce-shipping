import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import warehouseRoutes from "./routes/warehouse.routes";
import shippingRoutes from "./routes/shipping.routes";
import { errorHandler } from "./middlewares/error.middleware";

const app = express();

app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());

app.use("/api/v1/warehouse", warehouseRoutes);
app.use("/api/v1", shippingRoutes);

app.use(errorHandler);

export default app;