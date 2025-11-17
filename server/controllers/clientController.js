import models from "../models/models.js";

const { Client } = models;

export const getClients = async (req, res, next) => {
  try {
    const clients = await Client.findAll();
    res.status(200).json(clients);
  } catch (err) {
    next(err);
  }
};

export const createClient = async (req, res, next) => {
  try {
    const { name, rating, age } = req.body;
    const newclient = await Client.create({
      name,
      age,
    });
    res.status(201).json({ message: "Добавлено" });
  } catch (err) {
    next(err);
  }
};

export const getOneClient = async (req, res, next) => {
  try {
    const { id } = req.params;
    const oneclient = await Client.findOne({
      where: id,
    });
    res.status(200).json(oneclient);
  } catch (err) {
    next(err);
  }
};

export const deleteClient = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deleted = await Client.destroy({
      where: id,
    });
    res.status(200).json({ message: "deleted" });
  } catch (err) {
    next(err);
  }
};
