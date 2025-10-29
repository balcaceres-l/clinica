// backend/src/Models/asociaciones.js
import Usuario from './usuario.js';
import Cita from './cita.js';
import Mascota from './mascotas.js';
import Propietario from './propietario.js';

Usuario.hasMany(Cita, { foreignKey: 'idUsuario' });
Cita.belongsTo(Usuario, { foreignKey: 'idUsuario' });
Propietario.hasMany(Mascota, { foreignKey: 'idPropietario' });
Mascota.belongsTo(Propietario, { foreignKey: 'idPropietario' });
Mascota.hasMany(Cita, { foreignKey: 'idMascota' });
Cita.belongsTo(Mascota, { foreignKey: 'idMascota', as: 'Mascota' });

console.log("Asociaciones entre modelos establecidas.");