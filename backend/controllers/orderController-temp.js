import Order from "../models/Order.js";
import Cart from "../models/Cart.js";
import Product from "../models/Product.js";
import paymentConfig from "../config/paymentConfig.js";
import mongoose from "mongoose";

// CREATE ORDER
export const createOrder = async (req, res) => {
  try {
    const { shippingAddress, buyNow } = req.body;

    // Validate shipping address
    const requiredFields = [
      "fullName",
      "phone",
      "pincode",
      "houseNumber",
      "locality",
      "city",
      "state",
    ];

    if (
      !shippingAddress ||
      requiredFields.some(
        (field) =>
          !shippingAddress[field] ||
          !String(shippingAddress[field]).trim()
      )
    ) {
      return res.status(400).json({
        message: "Please provide complete shipping details",
      });
    }

    let cart = null;
    let sourceItems = [];

    // BUY NOW: Use only the selected product
    if (buyNow) {
      const { productId, quantity = 1, selectedColor = "" } = buyNow;

      if (!mongoose.isValidObjectId(productId)) {
        return res.status(400).json({
          message: "Invalid product",
        });
      }

      if (!Number.isInteger(quantity) || quantity < 1) {
        return res.status(400).json({
          message: "Invalid product quantity",
        });
      }

      sourceItems = [{
        product: productId,
        quantity,
        selectedColor,
      }];
    }

    // NORMAL CART CHECKOUT: Use customer's MongoDB cart
    else {
      cart = await Cart.findOne({
        user: req.user._id,
      });

      if (!cart || cart.items.length === 0) {
        return res.status(400).json({
          message: "Your cart is empty",
        });
      }

      sourceItems = cart.items;
    }

    const orderItems = [];
    let totalAmount = 0;

    // Validate products and calculate total
    for (const item of sourceItems) {
      const product = await Product.findOne({
        _id: item.product,
        isActive: true,
      });

      if (!product) {
        return res.status(400).json({
          message: "One or more products are unavailable",
        });
      }

      if (item.quantity > product.stock) {
        return res.status(400).json({
          message: `${product.name} has insufficient stock`,
        });
      }

      if (
        item.selectedColor &&
        !product.colors.includes(item.selectedColor)
      ) {
        return res.status(400).json({
          message: `Selected color is unavailable for ${product.name}`,
        });
      }

      const price = product.sellingPrice;

      orderItems.push({
        product: product._id,
        name: product.name,
        image: product.images[0],
        quantity: item.quantity,
        selectedColor: item.selectedColor,
        price,
      });

      totalAmount += price * item.quantity;
    }

    // Generate order number
    const orderNumber = `SS-${Date.now()}`;

    // Save order
    const order = await Order.create({
      orderNumber,
      user: req.user._id,
      items: orderItems,
      shippingAddress,
      totalAmount,
      paymentMethod: "upi_manual",
      paymentStatus: "pending",
      status: "pending",
    });

    // Clear cart ONLY for normal cart checkout
    if (!buyNow && cart) {
      cart.items = [];
      await cart.save();
    }

    return res.status(201).json({
      message: "Order placed successfully",
      order,
    });

  } catch (error) {
    console.error("Create order error:", error);

    return res.status(500).json({
      message: "Failed to place order",
      error: error.message,
    });
  }
};

// GET LOGGED-IN CUSTOMER'S ORDERS
export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      user: req.user._id,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      count: orders.length,
      orders,
    });

  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch your orders",
      error: error.message,
    });
  }
};

// GET SINGLE ORDER BY ID
export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    // Customer can only access their own order.
    // Admin can access any order.
    if (
      req.user.role !== "admin" &&
      order.user.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        message: "You are not allowed to view this order",
      });
    }

    return res.status(200).json({
      order,
    });

  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch order",
      error: error.message,
    });
  }
};

// ADMIN: GET ALL ORDERS
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .sort({ createdAt: -1 });

    return res.status(200).json({
      count: orders.length,
      orders,
    });

  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch orders",
      error: error.message,
    });
  }
};

// ADMIN: UPDATE PAYMENT STATUS
export const updatePaymentStatus = async (req, res) => {
  const session = await Order.startSession();

  try {
    const { paymentStatus } = req.body;

    const allowedStatuses = [
      "pending",
      "submitted",
      "paid",
      "failed",
      "refunded",
    ];

    if (!allowedStatuses.includes(paymentStatus)) {
      return res.status(400).json({
        message: "Invalid payment status",
      });
    }

    let updatedOrder;

    await session.withTransaction(async () => {
      const order = await Order.findById(req.params.id).session(session);

      if (!order) {
        throw new Error("ORDER_NOT_FOUND");
      }

      if (order.paymentStatus === "paid" && paymentStatus !== "paid") {
        throw new Error("PAID_STATUS_CANNOT_BE_REVERSED_HERE");
      }

      // Deduct stock only when payment is verified
      if (paymentStatus === "paid" && !order.stockDeducted) {
        for (const item of order.items) {
          const result = await Product.updateOne(
            {
              _id: item.product,
              stock: { $gte: item.quantity },
            },
            {
              $inc: { stock: -item.quantity },
            },
            { session }
          );

          if (result.modifiedCount !== 1) {
            throw new Error(`INSUFFICIENT_STOCK:${item.name}`);
          }
        }

        order.stockDeducted = true;
      }

      if (paymentStatus === "paid" && order.paymentStatus !== "paid") {
        order.verifiedBy = req.user._id;
        order.verifiedAt = new Date();
      }

      order.paymentStatus = paymentStatus;
      await order.save({ session });

      updatedOrder = order;
    });

    return res.status(200).json({
      message: "Payment status updated successfully",
      order: updatedOrder,
    });

  } catch (error) {
    if (error.message === "ORDER_NOT_FOUND") {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    if (error.message.startsWith("INSUFFICIENT_STOCK:")) {
      return res.status(400).json({
        message: `${error.message.split(":")[1]} has insufficient stock`,
      });
    }

    if (error.message === "PAID_STATUS_CANNOT_BE_REVERSED_HERE") {
      return res.status(400).json({
        message: "Paid orders cannot be reverted through this endpoint",
      });
    }

    console.error("Payment status update error:", error);

    return res.status(500).json({
      message: "Failed to update payment status",
      error: error.message,
    });

  } finally {
    await session.endSession();
  }
};

// ADMIN: UPDATE ORDER STATUS
export const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "confirmed",
      "processing",
      "shipped",
      "delivered",
      "cancelled",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid order status",
      });
    }

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    // Prevent changes to completed or cancelled orders
    if (["delivered", "cancelled"].includes(order.status)) {
      return res.status(400).json({
        message: "This order can no longer be updated",
      });
    }

    // Only paid orders can be processed or shipped
    if (
      ["confirmed", "processing", "shipped", "delivered"].includes(status) &&
      order.paymentStatus !== "paid"
    ) {
      return res.status(400).json({
        message: "Payment must be verified before confirming this order",
      });
    }

    // Define valid status transitions
    const transitions = {
      pending: ["confirmed", "cancelled"],
      confirmed: ["processing", "cancelled"],
      processing: ["shipped", "cancelled"],
      shipped: ["delivered"],
    };

    if (!transitions[order.status]?.includes(status)) {
      return res.status(400).json({
        message: `Cannot change order status from ${order.status} to ${status}`,
      });
    }

    order.status = status;
    await order.save();

    return res.status(200).json({
      message: "Order status updated successfully",
      order,
    });

  } catch (error) {
    console.error("Update order status error:", error);

    return res.status(500).json({
      message: "Failed to update order status",
      error: error.message,
    });
  }
};

// GET PAYMENT DETAILS
export const getPaymentDetails = (req, res) => {
  return res.status(200).json({
    upiId: paymentConfig.upiId,
    qrCodeUrl: paymentConfig.qrCodeUrl,
    receiverName: paymentConfig.receiverName,
  });
};

// CUSTOMER: SUBMIT PAYMENT PROOF
export const submitPaymentProof = async (req, res) => {
    try {
        const { transactionId = "", paymentScreenshot } = req.body;

        if (
            typeof paymentScreenshot !== "string" ||
            !paymentScreenshot.trim()
        ) {
            return res.status(400).json({
                message: "Payment screenshot is required",
            });
        }

        if (typeof transactionId !== "string") {
            return res.status(400).json({
                message: "Invalid transaction ID",
            });
        }

        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid order ID",
            });
        }

        const order = await Order.findOne({
            _id: req.params.id,
            user: req.user._id,
        });

        if (!order) {
            return res.status(404).json({
                message: "Order not found",
            });
        }

        if (order.status === "cancelled") {
            return res.status(400).json({
                message: "Payment cannot be submitted for a cancelled order",
            });
        }

        if (["paid", "refunded"].includes(order.paymentStatus)) {
            return res.status(400).json({
                message: "Payment has already been verified",
            });
        }

        if (order.paymentStatus === "submitted") {
            return res.status(400).json({
                message: "Payment proof has already been submitted",
            });
        }

        order.paymentScreenshot = paymentScreenshot.trim();
        order.transactionId = transactionId.trim();
        order.paymentStatus = "submitted";

        await order.save();

        return res.status(200).json({
            message: "Payment proof submitted successfully",
            order,
        });

    } catch (error) {
        console.error("Submit payment proof error:", error);

        return res.status(500).json({
            message: "Failed to submit payment proof",
        });
    }
};

export const requestOrderCancellation = async (req, res) => {
  try {
    const { reason } = req.body;

    if (!reason || !reason.trim()) {
      return res.status(400).json({
        message: "Cancellation reason is required",
      });
    }

    const order = await Order.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    if (["delivered", "cancelled"].includes(order.status)) {
      return res.status(400).json({
        message: "This order cannot be cancelled",
      });
    }

    if (order.cancellationStatus === "pending") {
      return res.status(400).json({
        message: "Cancellation request already submitted",
      });
    }

    order.cancellationRequested = true;
    order.cancellationReason = reason.trim();
    order.cancellationStatus = "pending";

    await order.save();

    return res.status(200).json({
      message: "Cancellation request submitted successfully",
      order,
    });

  } catch (error) {
    console.error("Cancellation request error:", error);

    return res.status(500).json({
      message: "Failed to submit cancellation request",
    });
  }
};

export const reviewCancellationRequest = async (req, res) => {
  const session = await Order.startSession();

  try {
    const { decision } = req.body;

    if (!["approved", "rejected"].includes(decision)) {
      return res.status(400).json({
        message: "Decision must be approved or rejected",
      });
    }

    let updatedOrder;

    await session.withTransaction(async () => {
      const order = await Order.findById(req.params.id).session(session);

      if (!order) {
        throw new Error("ORDER_NOT_FOUND");
      }

      if (order.cancellationStatus !== "pending") {
        throw new Error("NO_PENDING_REQUEST");
      }

      if (
        ["shipped", "delivered", "cancelled"].includes(order.status)
      ) {
        throw new Error("ORDER_NOT_ELIGIBLE");
      }

      if (decision === "rejected") {
        order.cancellationStatus = "rejected";
        order.cancellationRequested = false;
      } else {
        // Restore stock only if it was previously deducted
        if (order.stockDeducted) {
          for (const item of order.items) {
            await Product.updateOne(
              { _id: item.product },
              { $inc: { stock: item.quantity } },
              { session }
            );
          }

          order.stockDeducted = false;
        }

        order.cancellationStatus = "approved";
        order.status = "cancelled";

        if (order.paymentStatus === "paid") {
          order.refundStatus = "pending";
        }
      }

      await order.save({ session });
      updatedOrder = order;
    });

    return res.status(200).json({
      message: `Cancellation request ${decision} successfully`,
      order: updatedOrder,
    });

  } catch (error) {
    if (error.message === "ORDER_NOT_FOUND") {
      return res.status(404).json({ message: "Order not found" });
    }

    if (error.message === "NO_PENDING_REQUEST") {
      return res.status(400).json({
        message: "No pending cancellation request",
      });
    }

    if (error.message === "ORDER_NOT_ELIGIBLE") {
      return res.status(400).json({
        message: "This order is not eligible for cancellation approval",
      });
    }

    console.error("Cancellation review error:", error);

    return res.status(500).json({
      message: "Failed to review cancellation request",
    });

  } finally {
    await session.endSession();
  }
};

