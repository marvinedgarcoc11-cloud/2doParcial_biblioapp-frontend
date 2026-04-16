import { Router } from "express";
import {
  crearReserva,
  obtenerReservas,
  cancelarReserva,
  devolverLibro
} from "../controllers/reserva.controller";

const router = Router();

router.post("/", crearReserva);
router.get("/", obtenerReservas);
router.put("/cancelar/:id", cancelarReserva);
router.put("/devolver/:id", devolverLibro);

export default router;