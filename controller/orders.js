import OrderModel from "../model/order.js";
import CustomerModel from "../model/customer.js";
import ProductModel from "../model/products.js";

const orderController = {
  getHighValueOrders: async (req, res) => {
    try {

      const orders = await OrderModel.find({
        totalPrice: {
          $gt: 10000000,
        },
      });

      res.json({
        success: true,
        message: "High Value Orders",
        data: orders,
      });

    } catch (error) {

      res.status(500).json({
        success: false,
        message: error.message,
        data: null,
      });

    }
  },
  createOrder: async (req, res) => {

  try {

    const {
      customerId,
      productId,
      quantity
    } = req.body;

    if (!customerId)
      throw new Error("customerId is required");

    if (!productId)
      throw new Error("productId is required");

    if (!quantity)
      throw new Error("quantity is required");

    // Check customer

    const customer =
      await CustomerModel.findById(customerId);

    if (!customer)
      throw new Error("Customer not found");

    // Check product

    const product =
      await ProductModel.findById(productId);

    if (!product)
      throw new Error("Product not found");

    // Check stock

    if (quantity > product.quantity)
      throw new Error("Not enough stock");

    // Total Price

    const totalPrice =
      product.price * quantity;

    // Create order

    const newOrder =
      await OrderModel.create({
        customerId,
        productId,
        quantity,
        totalPrice,
      });

    // Update stock

    product.quantity =
      product.quantity - quantity;

    await product.save();

    res.status(201).json({
      success: true,
      message: "Create Order Successfully",
      data: newOrder,
    });

  } catch (error) {

    res.status(400).json({
      success: false,
      message: error.message,
      data: null,
    });

  }

},
updateOrder: async (req, res) => {

  try {

    const orderId = req.params.orderId;
    const { quantity } = req.body;

    if (!quantity)
      throw new Error("quantity is required");

    // Tìm order

    const order =
      await OrderModel.findById(orderId);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
        data: null,
      });
    }

    // Tìm product

    const product =
      await ProductModel.findById(
        order.productId
      );

    if (!product)
      throw new Error("Product not found");

    // Số lượng cũ

    const oldQuantity = order.quantity;

    // Chênh lệch

    const difference =
      quantity - oldQuantity;

    // Kiểm tra kho

    if (difference > product.quantity) {
      throw new Error(
        "Not enough stock"
      );
    }

    // Cập nhật kho

    product.quantity =
      product.quantity - difference;

    await product.save();

    // Cập nhật order

    order.quantity = quantity;

    order.totalPrice =
      product.price * quantity;

    await order.save();

    res.json({
      success: true,
      message: "Update Order Successfully",
      data: order,
    });

  } catch (error) {

    res.status(400).json({
      success: false,
      message: error.message,
      data: null,
    });

  }

},
};

export default orderController;