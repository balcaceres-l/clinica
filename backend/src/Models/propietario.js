// backend/src/Models/propietario.js
import { DataTypes } from "sequelize";
import sequelize from "../Config/db.js";
const Propietario = sequelize.define("Propietario", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
    field: "idPropietario"
  },
  nombre: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  telefono:{
    type: DataTypes.STRING(20),
    allowNull: false,
  },
  direccion: {
    type: DataTypes.STRING(255),
    allowNull: false,
  }
}, {
  tableName: 'propietario',
  timestamps: false 
});
export default Propietario;