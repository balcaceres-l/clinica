// src/Services/usuarioService.js

import Usuario from '../Models/Usuario.js';
import { Op } from 'sequelize';
import bcrypt from 'bcrypt';

export const buscarUsuarioPorId = async (id) => {
    try {
        const usuario = await Usuario.findByPk(id);
        
        if (!usuario) {
            const error = new Error("Usuario no encontrado");
            error.statusCode = 404; // Not Found
            throw error;
        }
        
        return usuario;
    } catch (err) {
        throw err; // Pasa el error al controlador
    }
};
export const loginUsuarioSimple = async (correo, contraseña) => {
    try {
        
        const usuario = await Usuario.findOne({ where: { correo } });
        
        if (!usuario) {
            const error = new Error("Credenciales incorrectas");
            error.statusCode = 401; // Unauthorized
            throw error;
        }

        // 2. Comparar la contraseña
        const esValida = await bcrypt.compare(contraseña, usuario.contraseña);
        
        if (!esValida) {
            const error = new Error("Credenciales incorrectas");
            error.statusCode = 401;
            throw error;
        }

        // 3. Devolver el usuario (sin la contraseña)
        usuario.contraseña = undefined;
        return usuario;

    } catch (err) {
        throw err;
    }
};

export const crearUsuario = async (datosUsuario) => {
    try {
        const { nombre, correo, especialidad, contraseña } = datosUsuario;

        // 1. Verificar si el correo ya existe
        const existeCorreo = await Usuario.findOne({ where: { correo } });
        if (existeCorreo) {
            const error = new Error("El correo electrónico ya está registrado");
            error.statusCode = 400; // Bad Request
            throw error;
        }

        // 2. Hashear la contraseña
        const salt = await bcrypt.genSalt(10);
        const contraseñaHasheada = await bcrypt.hash(contraseña, salt);

        // 3. Crear el usuario
        const nuevoUsuario = await Usuario.create({
            nombre,
            correo,
            especialidad,
            contraseña: contraseñaHasheada
        });

        // Por seguridad, no devolvemos la contraseña hasheada
        nuevoUsuario.contraseña = undefined; 
        
        return nuevoUsuario;

    } catch (err) {
        throw err;
    }
};

export const actualizarUsuario = async (id, datosActualizados) => {
    try {
        const usuario = await buscarUsuarioPorId(id); // Reutilizamos la función para verificar si existe

        const { nombre, correo, especialidad } = datosActualizados;

        // Si el correo se está actualizando, verificar que no esté en uso por OTRO usuario
        if (correo && correo !== usuario.correo) {
            const existeCorreo = await Usuario.findOne({ 
                where: {
                    correo,
                    id: { [Op.ne]: id } // [Op.ne] significa "Not Equal" (distinto de)
                }
            });

            if (existeCorreo) {
                const error = new Error("El nuevo correo electrónico ya está en uso");
                error.statusCode = 400;
                throw error;
            }
        }
        usuario.nombre = nombre || usuario.nombre;
        usuario.correo = correo || usuario.correo;
        usuario.especialidad = especialidad !== undefined ? especialidad : usuario.especialidad;

        await usuario.save();

        usuario.contraseña = undefined; 
        return usuario;

    } catch (err) {
        throw err;
    }
};

export const eliminarUsuario = async (id) => {
    try {
        const usuario = await buscarUsuarioPorId(id);

        await usuario.destroy();
        
        return true;

    } catch (err) {
        throw err;
    }
};