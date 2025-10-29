// src/Routes/usuarioRoutes.js

import { Router } from 'express';
import * as usuarioController from '../Controllers/usuarioController.js';
const router = Router();
router.post('/login', usuarioController.postLoginUsuario);
router.get('/:id', usuarioController.getUsuarioPorId);
router.post('/', usuarioController.postCrearUsuario);

router.put('/:id', usuarioController.putActualizarUsuario);
router.delete('/:id', usuarioController.deleteUsuario);

export default router;