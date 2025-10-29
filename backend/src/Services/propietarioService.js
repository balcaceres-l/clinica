import Propietario from "../Models/propietario";
export const crearPropietario = async (datosPropietario) => {
  try {
    const { nombre, telefono, direccion } = datosPropietario;
    const nuevoPropietario = await Propietario.create({
      nombre,
      telefono,
      direccion
    });
    return nuevoPropietario;
  } catch (err) {
    throw err;
  } 
};
export const buscarPropietarioPorId = async (id) => {
  try {
    const propietario = await Propietario.findByPk(id);
    if (!propietario) {
      const error = new Error("Propietario no encontrado");
      error.statusCode = 404; 
      throw error;
    }
    return propietario;
  } catch (err) {
    throw err; 
  }
};
export const actualizarPropietario = async (id, datosActualizados) => {
  try {
    const propietario = await buscarPropietarioPorId(id);
    const { nombre, telefono, direccion } = datosActualizados;
    if (nombre !== undefined) propietario.nombre = nombre;
    if (telefono !== undefined) propietario.telefono = telefono;
    if (direccion !== undefined) propietario.direccion = direccion;
    await propietario.save();
    return propietario;
  } catch (err) {
    throw err;
  }
};
