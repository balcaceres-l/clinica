import * as mascotaService from '../Services/mascotaService.js';

/**
 * Controlador para crear una Mascota y su Propietario.
 * Espera un body: { mascota: {...}, propietario: {...} }
 */
export const postCrearMascota = async (req, res, next) => {
    try {
        const { mascota, propietario } = req.body;

        // Validación de entrada básica
        if (!mascota || !propietario) {
            const error = new Error("Datos de mascota y propietario son requeridos");
            error.statusCode = 400;
            throw error;
        }
        if (!mascota.nombre || !mascota.especie || !propietario.nombre || !propietario.telefono) {
             const error = new Error("Campos obligatorios faltantes");
            error.statusCode = 400;
            throw error;
        }

        const nuevaMascota = await mascotaService.crearMascotaConPropietario(mascota, propietario);
        
        res.status(201).json({
            message: "Mascota y propietario creados exitosamente",
            data: nuevaMascota
        });
    } catch (err) {
        next(err); // Pasa al middleware de error global
    }
};

/**
 * Controlador para obtener todas las mascotas.
 */
export const getMascotas = async (req, res, next) => {
    try {
        const mascotas = await mascotaService.obtenerMascotas();
        res.status(200).json(mascotas);
    } catch (err) {
        next(err);
    }
};

/**
 * Controlador para obtener una mascota por ID.
 */
export const getMascotaPorId = async (req, res, next) => {
    try {
        const { id } = req.params;
        const mascota = await mascotaService.obtenerMascotaPorId(id);
        res.status(200).json(mascota);
    } catch (err) {
        next(err);
    }
};

/**
 * Controlador para actualizar una mascota.
 */
export const putActualizarMascota = async (req, res, next) => {
    try {
        const { id } = req.params;
        const datosActualizados = req.body;
        
        const mascotaActualizada = await mascotaService.actualizarMascota(id, datosActualizados);
        
        res.status(200).json({
            message: "Mascota actualizada exitosamente",
            data: mascotaActualizada
        });
    } catch (err) {
        next(err);
    }
};

/**
 * Controlador para eliminar una mascota.
 */
export const deleteMascota = async (req, res, next) => {
    try {
        const { id } = req.params;
        await mascotaService.eliminarMascota(id);
        
        res.status(200).json({ 
            message: "Mascota eliminada exitosamente" 
        });
    } catch (err) {
        next(err);
    }
};