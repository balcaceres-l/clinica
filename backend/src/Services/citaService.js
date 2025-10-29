import Cita from '../Models/cita.js';
import Mascota from '../Models/mascotas.js';
import Propietario from '../Models/propietario.js';
import Usuario from '../Models/usuario.js'; 

const includeOpciones = [
    {
        model: Usuario,
        attributes: ['id', 'nombre', 'especialidad'] 
    },
    {
        model: Mascota,
        as: 'Mascota',
        attributes: ['id', 'nombre', 'especie'], 
        include: {
            model: Propietario,
            attributes: ['id', 'nombre', 'telefono'] 
        }
    }
];
export const crearCita = async (datosCita) => {
    try {
        const { fecha, idMascota, idUsuario } = datosCita;
        if (!fecha || !idMascota || !idUsuario) {
            throw new Error("Fecha, idMascota y idUsuario son requeridos.");
        }

        const nuevaCita = await Cita.create(datosCita);
        await nuevaCita.reload({ include: includeOpciones });
        
        return nuevaCita;
    } catch (err) {
        throw err;
    }
};
export const obtenerCitas = async () => {
    try {
        const citas = await Cita.findAll({
            include: includeOpciones,
            order: [['fecha', 'DESC']] 
        });
        return citas;
    } catch (err) {
        throw err;
    }
};
export const obtenerCitaPorId = async (id) => {
    try {
        const cita = await Cita.findByPk(id, {
            include: includeOpciones
        });

        if (!cita) {
            const error = new Error("Cita no encontrada");
            error.statusCode = 404;
            throw error;
        }
        
        return cita;
    } catch (err) {
        throw err;
    }
};
export const actualizarCita = async (id, datosActualizados) => {
    try {
        const cita = await Cita.findByPk(id);
        if (!cita) {
            const error = new Error("Cita no encontrada");
            error.statusCode = 404;
            throw error;
        }
        delete datosActualizados.idMascota;
        delete datosActualizados.idUsuario;

        await cita.update(datosActualizados);
        await cita.reload({ include: includeOpciones });
        return cita;
    } catch (err) {
        throw err;
    }
};
export const eliminarCita = async (id) => {
    try {
        const cita = await Cita.findByPk(id);
        if (!cita) {
            const error = new Error("Cita no encontrada");
            error.statusCode = 404;
            throw error;
        }
        
        await cita.destroy();
        return true;
    } catch (err) {
        throw err;
    }
};