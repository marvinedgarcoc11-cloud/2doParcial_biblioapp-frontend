import { Router } from "express";
import {
  crearLibro,
  obtenerLibros,
  obtenerLibrosDisponibles,
  actualizarLibro,
  eliminarLibro
} from "../controllers/libro.controller";

const router = Router();

router.post("/", crearLibro);
router.get("/", obtenerLibros);
router.get("/disponibles", obtenerLibrosDisponibles);
router.put("/:id", actualizarLibro);
router.delete("/:id", eliminarLibro);

export default router;