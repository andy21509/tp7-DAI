import express from 'express';
import { getMaterias, postMateria } from '../controllers/materiaController.js';

const router = express.Router();

router.get('/', getMaterias);
router.post('/', postMateria);

export default router;
