import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoute.js";
import mediaRoutes from "./routes/mediaRoute.js";
import purchaseRoutes from "./routes/purchaseRoute.js";
import walletRoutes from "./routes/walletRoute.js";
import path from "path";


const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth",authRoutes);
app.use("/api/media", mediaRoutes);
app.use("/api/purchase", purchaseRoutes);
app.use("/api/wallet", walletRoutes);
app.use("/uploads",express.static(path.join("src/uploads")));

export default app;