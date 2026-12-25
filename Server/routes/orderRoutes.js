const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const { createOrder, getMyOrders, cancelOrder } = require("../controllers/orderController");

router.post("/", authMiddleware, createOrder);
router.get("/my-orders", authMiddleware, getMyOrders);
router.patch("/:id/cancel", authMiddleware, cancelOrder);
module.exports = router;