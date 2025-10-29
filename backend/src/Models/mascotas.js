// backend/src/Models/mascotas.js
import { DataTypes } from "sequelize";
import sequelize from "../Config/db.js";

const Mascota= sequelize.define("Mascota", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
    field: "idMascota",
  },
  nombre: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  especie:{
    type: DataTypes.STRING(50),
    allowNull: false,
  },
  raza: {
    type: DataTypes.STRING(50),
    allowNull: false,
  },
  edad: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  idPropietario: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: "propietario",
      key: "idPropietario",
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
    },
  },
}, {
  tableName: "mascotas",
  timestamps: false 
});
export default Mascota;