import models from "../models/models.js";

const { OrderItem } = models;

export const getOrderItems = async (req, res) => {
  try {
    const data = await OrderItem.findAll();
    res.status(200).json(data);
  } catch (error) {
    console.error("Ошибка при получении элементов заказа:", error);
    res.status(500).json({ message: "Ошибка сервера" });
  }
};
