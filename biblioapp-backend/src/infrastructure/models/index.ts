import { Categoria } from "./categoria.model";
import { Libro } from "./libro.model";
import { Autor } from "./autor.model";
import { Usuario } from "./usuario.model";
import { Reserva } from "./reserva.model";

Categoria.hasMany(Libro, { foreignKey: "categoria_id" });
Libro.belongsTo(Categoria, { foreignKey: "categoria_id" });

Usuario.hasMany(Reserva, { foreignKey: "usuario_id" });
Reserva.belongsTo(Usuario, { foreignKey: "usuario_id" });

Libro.hasMany(Reserva, { foreignKey: "libro_id" });
Reserva.belongsTo(Libro, { foreignKey: "libro_id" });

Libro.belongsToMany(Autor, {
  through: "libro_autores",
  foreignKey: "libro_id"
});

Autor.belongsToMany(Libro, {
  through: "libro_autores",
  foreignKey: "autor_id"
});