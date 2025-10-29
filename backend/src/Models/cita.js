// backend/src/Models/cita.js
import { DataTypes, Sequelize } from "sequelize";
import sequelize from "../Config/db.js";

const Cita = sequelize.define("Cita", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
    field: "idCita"
  },
  fecha: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  diagnostico:{
    type: DataTypes.TEXT,
    allowNull: true,
  },
  estado:{
    type: DataTypes.ENUM('Pendiente', 'Completada'),
    allowNull: false,
    defaultValue: 'Pendiente'
  },
  idMascota:{
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: "mascotas",
      key: "idMascota",
    },
  },
  idUsuario:{
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: "usuarios",
      key: "idUsuario",
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
    },
  }
}, {
  tableName: 'cita',
  timestamps: false
});

export default Cita;