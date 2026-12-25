const User = require("../models/User");
const Food = require("../models/Food");
const Order = require("../models/Order");

const createOrder = async (req, res) => {
  try {
    const { items } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        message: "Please select food items",
      });
    }

    // Calculate total tokens
    let totalTokens = 0;
    const orderItems = [];

    for (const item of items) {
      if (!Number.isInteger(item.quantity) || item.quantity <= 0) {
        return res.status(400).json({
          message: "Invalid food quantity",
        });
      }

      const food = await Food.findById(item.foodId);

      if (!food || !food.isAvailable) {
        return res.status(404).json({
          message: "Food item not available",
        });
      }

      totalTokens += food.price * item.quantity;

      orderItems.push({
        food: food._id,
        quantity: item.quantity,
        price: food.price,
      });
    }

    // Check and deduct user tokens atomically
    const user = await User.findOneAndUpdate(
      {
        _id: req.user.id,
        tokens: { $gte: totalTokens },
      },
      {
        $inc: { tokens: -totalTokens },
      },
      { new: true }
    );

    if (!user) {
      return res.status(400).json({
        message: "Insufficient tokens",
      });
    }

    // Create order
    const order = await Order.create({
      user: user._id,
      items: orderItems,
      totalTokens,
    });

    res.status(201).json({
      message: "Food order placed successfully",
      remainingTokens: user.tokens,
      order,
    });

  } catch (error) {
    res.status(500).json({
      message: "Order failed",
      error: error.message,
    });
  }
};

  const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      user: req.user.id,
    })
      .populate("items.food", "name price category")
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: orders.length,
      orders,
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch orders",
      error: error.message,
    });
  }
};

const cancelOrder = async (req, res) => {
  try {
    const order = await Order.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id, orderStatus: "confirmed" },
      { orderStatus: "cancelled" },
      { new: true },
    );
    if (!order) {
      return res.status(404).json({ message: "Active food order not found." });
    }

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { $inc: { tokens: order.totalTokens } },
      { new: true },
    );

    return res.status(200).json({
      message: "Food order cancelled and tokens refunded.",
      remainingTokens: user.tokens,
      order,
    });
  } catch (error) {
    return res.status(500).json({ message: "Unable to cancel food order.", error: error.message });
  }
};

module.exports = { createOrder, getMyOrders, cancelOrder };