import Mascota from '../Models/mascotas.js';
import Propietario from '../Models/propietario.js';
import sequelize from '../Config/db.js'; 
export const crearMascotaConPropietario = async (datosMascota, datosPropietario) => {
    
    const t = await sequelize.transaction();

    try {
        const nuevoPropietario = await Propietario.create(datosPropietario, { 
            transaction: t 
        });
        const nuevaMascota = await Mascota.create({
            ...datosMascota,
            idPropietario: nuevoPropietario.id 
        }, { 
            transaction: t 
        });
        await t.commit();
        await nuevaMascota.reload({ include: { model: Propietario } });
        
        return nuevaMascota;

    } catch (err) {
        await t.rollback();
        throw new Error(`Error al crear la mascota: ${err.message}`);
    }
};

export const obtenerMascotas = async () => {
    try {
        return await Mascota.findAll({
            include: { 
                model: Propietario,
                attributes: ['nombre', 'telefono'] 
            }
        });
    } catch (err) {
        throw err;
    }
};

export const obtenerMascotaPorId = async (id) => {
    try {
        const mascota = await Mascota.findByPk(id, {
            include: { model: Propietario }
        });
        
        if (!mascota) {
            const error = new Error("Mascota no encontrada");
            error.statusCode = 404;
            throw error;
        }
        return mascota;
    } catch (err) {
        throw err;
    }
};

export const actualizarMascota = async (id, datosActualizados) => {
    try {
        const mascota = await obtenerMascotaPorId(id); 
        delete datosActualizados.idPropietario;

        await mascota.update(datosActualizados);
        return mascota;
    } catch (err) {
        throw err;
    }
};


export const eliminarMascota = async (id) => {
    try {
        const mascota = await obtenerMascotaPorId(id);
        await mascota.destroy();
        return true;
    } catch (err) {
        throw err;
    }
};