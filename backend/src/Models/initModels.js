import Usuario from './usuario.js';
import Cita from './cita.js';
import Mascota from './mascotas.js';
import Propietario from './propietario.js';
import './asociaciones.js';
const initModels = () => {
  return {
    Usuario,
    Cita,
    Mascota,
    Propietario
  };
}
export default initModels;
