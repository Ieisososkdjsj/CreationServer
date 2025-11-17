import models from "../models/models.js";

const { Product } = models;

export const getProducts = async (req, res) => {
  try {
    const data = await Product.findAll();
    res.status(200).json(data);
  } catch (error) {
    console.error("Ошибка при получении продуктов:", error);
    res.status(500).json({ message: "Ошибка сервера" });
  }
};

export const updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;

    const [updated] = await Product.update(req.body, {
      where: { id },
    });

    if (!updated) {
      return res.status(404).json({ message: "Продукт не найден" });
    }

    const product = await Product.findByPk(id);
    res.json(product);
  } catch (error) {
    next(error);
  }
};
