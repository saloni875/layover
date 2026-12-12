import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
    {
        orderNumber: {
            type: String,
            required: true,
            unique: true,
        },

        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        items: [
            {
                product: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "Product",
                    required: true,
                },
                name: {
                    type: String,
                    required: true,
                },
                image: {
                    type: String,
                    required: true,
                },
                quantity: {
                    type: Number,
                    required: true,
                    min: 1,
                },
                selectedColor: {
                    type: String,
                    default: "",
                },
                price: {
                    type: Number,
                    required: true,
                    min: 0,
                },
            },
        ],

        shippingAddress: {
            fullName: {
                type: String,
                required: true,
                trim: true,
            },
            phone: {
                type: String,
                required: true,
                trim: true,
            },
            pincode: {
                type: String,
                required: true,
                trim: true,
            },
            houseNumber: {
                type: String,
                required: true,
                trim: true,
            },
            buildingName: {
                type: String,
                default: "",
                trim: true,
            },
            street: {
                type: String,
                default: "",
                trim: true,
            },
            landmark: {
                type: String,
                default: "",
                trim: true,
            },
            locality: {
                type: String,
                required: true,
                trim: true,
            },
            city: {
                type: String,
                required: true,
                trim: true,
            },
            state: {
                type: String,
                required: true,
                trim: true,
            },
        },

        totalAmount: {
            type: Number,
            required: true,
            min: 0,
        },

        paymentMethod: {
            type: String,
            enum: ["upi_manual"],
            default: "upi_manual",
        },

        paymentStatus: {
            type: String,
            enum: ["pending", "submitted", "paid", "failed", "refunded"],
            default: "pending",
        },

        stockDeducted: {
            type: Boolean,
            default: false,
        },

        verifiedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            default: null,
        },

        verifiedAt: {
            type: Date,
            default: null,
        },

        transactionId: {
            type: String,
            default: "",
        },

        paymentScreenshot: {
            type: String,
            default: "",
        },

        status: {
            type: String,
            enum: ["pending", "confirmed", "processing", "shipped", "delivered", "cancelled"],
            default: "pending",
        },

        cancellationRequested: {
            type: Boolean,
            default: false,
        },

        cancellationReason: {
            type: String,
            default: "",
            trim: true,
        },

        cancellationStatus: {
            type: String,
            enum: ["none", "pending", "approved", "rejected"],
            default: "none",
        },

        refundStatus: {
            type: String,
            enum: ["none", "pending", "completed"],
            default: "none",
        },
    },
    { timestamps: true }
);

const Order = mongoose.model("Order", orderSchema);

export default Order;