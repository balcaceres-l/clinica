import { Router } from 'express';

import * as mascotaController from '../Controllers/mascotaController.js';
// Aquí deberías importar tus middlewares de autenticación (ej. verificarToken)
// y validación (ej. express-validator)

const router = Router();

// GET /api/mascotas - Obtener todas las mascotas
router.get(
    '/', 
    // verificarToken, // <-- Deberías proteger esta ruta
    mascotaController.getMascotas
);

// POST /api/mascotas - Crear una mascota Y su propietario
router.post(
    '/', 
    // verificarToken,
    // Aquí irían los validadores
    mascotaController.postCrearMascota
);

// GET /api/mascotas/:id - Obtener una mascota específica
router.get(
    '/:id', 
    // verificarToken,
    mascotaController.getMascotaPorId
);

// PUT /api/mascotas/:id - Actualizar una mascota
router.put(
    '/:id', 
    // verificarToken,
    mascotaController.putActualizarMascota
);

// DELETE /api/mascotas/:id - Eliminar una mascota
router.delete(
    '/:id', 
    // verificarToken,
    mascotaController.deleteMascota
);

export default router;