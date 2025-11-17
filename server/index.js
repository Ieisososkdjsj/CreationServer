import express from "express";
import cors from "cors";
import "dotenv/config";
import sequelize from "./db.js";
import router from "./routes/router.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();
const PORT = process.env.PORT || 5222;

app.use(cors());
app.use(express.json());

app.use("/api", router);
app.use(errorHandler);

const start = async () => {
  try {
    await sequelize.authenticate();
    console.log("Успешное подключение к БД");

    await sequelize.sync();
    console.log("Таблицы синхронизированы");

    app.listen(PORT, () => {
      console.log(`Сервер работает на порту ${PORT}`);
    });
  } catch (error) {
    console.error("Ошибка подключения к БД:", error);
  }
};

start();
