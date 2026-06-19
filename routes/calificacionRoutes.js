import express from 'express';
import { getCalificaciones, postCalificacion } from '../controllers/calificacionController.js';

const router = express.Router();

router.get('/', getCalificaciones);
router.post('/', postCalificacion);

export default router;
