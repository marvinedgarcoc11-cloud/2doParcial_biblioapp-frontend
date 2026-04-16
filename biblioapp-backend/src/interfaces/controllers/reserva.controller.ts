import { Request, Response } from "express";
import { Reserva } from "../../infrastructure/models/reserva.model";
import { Libro } from "../../infrastructure/models/libro.model";
import { Usuario } from "../../infrastructure/models/usuario.model";

export const crearReserva = async (req: Request, res: Response) => {
  try {
    const { libro_id } = req.body;

    const reservaActiva = await Reserva.findOne({
      where: {
        libro_id,
        estado: "ACTIVA"
      }
    });

    if (reservaActiva) {
      return res.status(400).json({
        message: "El libro ya está reservado"
      });
    }

    const reserva = await Reserva.create({
      ...req.body,
      fecha_reserva: new Date(),
      estado: "ACTIVA"
    });

    res.json(reserva);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error });
  }
};

export const obtenerReservas = async (req: Request, res: Response) => {
  try {
    const reservas = await Reserva.findAll({
      include: [Libro, Usuario]
    });

    res.json(reservas);
  } catch (error) {
    res.status(500).json({ error });
  }
};

export const cancelarReserva = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await Reserva.update(
      { estado: "CANCELADA" },
      { where: { id } }
    );

    res.json({ message: "Reserva cancelada" });
  } catch (error) {
    res.status(500).json({ error });
  }
};

export const devolverLibro = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await Reserva.update(
      {
        estado: "DEVUELTA",
        fecha_devolucion: new Date()
      },
      { where: { id } }
    );

    res.json({ message: "Libro devuelto" });
  } catch (error) {
    res.status(500).json({ error });
  }
};
