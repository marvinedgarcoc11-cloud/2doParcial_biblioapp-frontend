import { Request, Response } from "express";
import { Categoria } from "../../infrastructure/models/categoria.model";

export const crearCategoria = async (req: Request, res: Response) => {
  try {
    const categoria = await Categoria.create(req.body);
    res.json(categoria);
  } catch (error) {
    res.status(500).json({ error: "Error al crear categoría" });
  }
};

export const obtenerCategorias = async (req: Request, res: Response) => {
  try {
    const categorias = await Categoria.findAll();
    res.json(categorias);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener categorías" });
  }
};

export const actualizarCategoria = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await Categoria.update(req.body, { where: { id } });
    res.json({ message: "Categoría actualizada" });
  } catch (error) {
    res.status(500).json({ error: "Error al actualizar" });
  }
};

export const eliminarCategoria = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await Categoria.destroy({ where: { id } });
    res.json({ message: "Categoría eliminada" });
  } catch (error) {
    res.status(500).json({ error: "Error al eliminar" });
  }
};