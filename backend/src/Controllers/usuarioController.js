// src/Controllers/usuarioController.js

import * as usuarioService from '../Services/usuario.js';

export const getUsuarioPorId = async (req, res, next) => {
    try {
        const { id } = req.params;
        const usuario = await usuarioService.buscarUsuarioPorId(id);
        usuario.contraseña = undefined; 
        
        res.status(200).json(usuario);
    } catch (err) {
        next(err); 
    }
};

export const postCrearUsuario = async (req, res, next) => {
    console.log("LOG: Datos recibidos para registro:", req.body);
    try {
        const datosUsuario = req.body; 
        
        if (!datosUsuario.nombre || !datosUsuario.correo || !datosUsuario.especialidad || !datosUsuario.contraseña) {
            const error = new Error("Nombre, correo, contraseña y especialidad son obligatorios error 100");
            error.statusCode = 400;
            throw error;
        }

        const nuevoUsuario = await usuarioService.crearUsuario(datosUsuario);
        
        res.status(201).json({ // 201 Created
            message: "Usuario creado exitosamente",
            usuario: nuevoUsuario
        });
    } catch (err) {
        next(err);
    }
};

export const putActualizarUsuario = async (req, res, next) => {
    try {
        const { id } = req.params;
        const datosActualizados = req.body;

        // No se debe permitir actualizar la contraseña desde este endpoint
        if (datosActualizados.contraseña) {
            const error = new Error("No se puede actualizar la contraseña desde este endpoint");
            error.statusCode = 400;
            throw error;
        }

        const usuarioActualizado = await usuarioService.actualizarUsuario(id, datosActualizados);
        
        res.status(200).json({
            message: "Usuario actualizado exitosamente",
            usuario: usuarioActualizado
        });
    } catch (err) {
        next(err);
    }
};

/**
 * Controlador para eliminar un usuario.
 */
export const deleteUsuario = async (req, res, next) => {
    try {
        const { id } = req.params;
        await usuarioService.eliminarUsuario(id);
        
        res.status(200).json({ 
            message: "Usuario eliminado exitosamente" 
        });
        
    } catch (err) {
        next(err);
    }
};
export const postLoginUsuario = async (req, res, next) => {
    try {
        const { correo, contraseña } = req.body;

        if (!correo || !contraseña) {
            const error = new Error("Correo y contraseña son obligatorios");
            error.statusCode = 400;
            throw error;
        }

        // Llamamos al nuevo servicio simplificado
        const usuario = await usuarioService.loginUsuarioSimple(correo, contraseña);

        // Si tiene éxito, solo devolvemos el usuario.
        res.status(200).json({
            message: "Login exitoso",
            usuario: usuario 
            // No hay token
        });

    } catch (err) {
        next(err); // Pasa al middleware de error
    }
};