import models from "../models/models.js";

const { Order } = models;

export const getOrders = async (req, res) => {
  try {
    const data = await Order.findAll();
    res.status(200).json(data);
  } catch (error) {
    console.error("Ошибка при получении заказов:", error);
    res.status(500).json({ message: "Ошибка сервера" });
  }
};

export const updateStatusOrder = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const order = await Order.findByPk(id);
    if (!order) {
      return res.status(404).json({ message: "Заказ не найден" });
    }
    order.status = status;
    await order.save();
    res.json(order);
  } catch (error) {
    next(error);
  }
};
