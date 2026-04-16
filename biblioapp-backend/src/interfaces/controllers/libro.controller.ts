import { Request, Response } from "express";
import { Libro } from "../../infrastructure/models/libro.model";
import { Categoria } from "../../infrastructure/models/categoria.model";
import { Reserva } from "../../infrastructure/models/reserva.model";

// Crear libro
export const crearLibro = async (req: Request, res: Response) => {
  try {
    const libro = await Libro.create(req.body);
    res.json(libro);
  } catch (error) {
  console.error(error);
  res.status(500).json({ error });
}
};

// Obtener todos los libros
export const obtenerLibros = async (req: Request, res: Response) => {
  try {
    const libros = await Libro.findAll({
      include: [Categoria]
    });
    res.json(libros);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener libros" });
  }
};

// Libros disponibles (SIN reserva activa)
export const obtenerLibrosDisponibles = async (req: Request, res: Response) => {
  try {
    const libros = await Libro.findAll({
      include: [
        Categoria,
        {
          model: Reserva,
          required: false,
          where: {
            estado: "ACTIVA"
          }
        }
      ]
    });

    const disponibles = libros.filter((libro: any) => {
      return !libro.Reservas || libro.Reservas.length === 0;
    });

    res.json(disponibles);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener disponibles" });
  }
};

// Actualizar libro
export const actualizarLibro = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await Libro.update(req.body, { where: { id } });
    res.json({ message: "Libro actualizado" });
  } catch (error) {
    res.status(500).json({ error: "Error al actualizar" });
  }
};

// Eliminar libro
export const eliminarLibro = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await Libro.destroy({ where: { id } });
    res.json({ message: "Libro eliminado" });
  } catch (error) {
    res.status(500).json({ error: "Error al eliminar" });
  }
};
