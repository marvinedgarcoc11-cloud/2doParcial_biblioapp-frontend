import { Router } from "express";
import {
  crearCategoria,
  obtenerCategorias,
  actualizarCategoria,
  eliminarCategoria
} from "../controllers/categoria.controller";

const router = Router();

router.post("/", crearCategoria);
router.get("/", obtenerCategorias);
router.put("/:id", actualizarCategoria);
router.delete("/:id", eliminarCategoria);

export default router;