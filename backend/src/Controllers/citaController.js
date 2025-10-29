import * as citaService from '../Services/citaService.js';

export const postCrearCita = async (req, res, next) => {
    try {
        const { fecha, idMascota, diagnostico } = req.body;
        const { idUsuario } = req.body; 

        if (!fecha || !idMascota || !idUsuario) {
            const error = new Error("Fecha, idMascota y idUsuario son obligatorios.");
            error.statusCode = 400;
            throw error;
        }

        const datosCita = { fecha, idMascota, idUsuario, diagnostico };
        const nuevaCita = await citaService.crearCita(datosCita);
        
        res.status(201).json({
            message: "Cita agendada exitosamente",
            data: nuevaCita
        });
    } catch (err) {
        next(err); 
    }
};

export const getCitas = async (req, res, next) => {
    try {
        const citas = await citaService.obtenerCitas();
        res.status(200).json(citas);
        console.log("Citas obtenidas:", citas);
    } catch (err) {
        next(err);
    }
};

export const getCitaPorId = async (req, res, next) => {
    try {
        const { id } = req.params;
        const cita = await citaService.obtenerCitaPorId(id);
        res.status(200).json(cita);
    } catch (err) {
        next(err);
    }
};

export const putActualizarCita = async (req, res, next) => {
    try {
        const { id } = req.params;
        const datosActualizados = req.body;

        const citaActualizada = await citaService.actualizarCita(id, datosActualizados);
        
        res.status(200).json({
            message: "Cita actualizada exitosamente",
            data: citaActualizada
        });
    } catch (err) {
        next(err);
    }
};

export const deleteCita = async (req, res, next) => {
    try {
        const { id } = req.params;
        await citaService.eliminarCita(id);
        
        res.status(200).json({ 
            message: "Cita eliminada exitosamente" 
        });
    } catch (err) {
        next(err);
    }
};