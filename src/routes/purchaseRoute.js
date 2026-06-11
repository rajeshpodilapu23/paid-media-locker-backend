import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";

import {
  unlockMedia,
  getPurchases,
  getTransactions,
} from "../controllers/purchaseController.js";

const router = express.Router();

router.post(
  "/:id/unlock",
  authMiddleware,
  unlockMedia
);

router.get(
  "/purchases",
  authMiddleware,
  getPurchases
);

router.get(
  "/transactions",
  authMiddleware,
  getTransactions
);

export default router;