import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { sequelize } from "./config/database";
import "./infrastructure/models";
import categoriaRoutes from "./interfaces/routes/categoria.routes";
import libroRoutes from "./interfaces/routes/libro.routes";
import reservaRoutes from "./interfaces/routes/reserva.routes";

dotenv.config();

const app = express();

app.use(cors({
  origin: "http://localhost:4200"
}));

app.use(express.json());
app.use("/categorias", categoriaRoutes);
app.use("/libros", libroRoutes);
app.use("/reservas", reservaRoutes);

app.get("/", (req, res) => {
  res.send("API BiblioApp funcionando");
});

const PORT = process.env.PORT || 3000;

sequelize.authenticate()
  .then(() => {
    console.log("DB conectada");
    app.listen(PORT, () => {
      console.log(`Servidor en puerto ${PORT}`);
    });
  })
  .catch(err => console.log(err));