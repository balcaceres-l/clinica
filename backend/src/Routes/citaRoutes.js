import { Router } from 'express';
import * as citaController from '../Controllers/citaController.js';


const router = Router();

router.get('/',  citaController.getCitas);

router.post('/', citaController.postCrearCita);
router.get('/:id', citaController.getCitaPorId);

router.put('/:id', citaController.putActualizarCita);

router.delete('/:id', citaController.deleteCita);

export default router;