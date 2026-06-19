import express from 'express';
import materiaRoutes from './routes/materiaRoutes.js';
import calificacionRoutes from './routes/calificacionRoutes.js';

const app = express();
app.use(express.json());

app.use('/materias', materiaRoutes);
app.use('/calificaciones', calificacionRoutes);

app.listen(3000, () => console.log('Server running on port 3000'));
