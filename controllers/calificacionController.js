import * as service from '../services/calificacionService.js';

export const getCalificaciones = async (req, res) => {
  const data = await service.listarCalificaciones();
  res.json(data);
};

export const postCalificacion = async (req, res) => {
  const { alumnoId, materiaId, nota } = req.body;
  const data = await service.crearCalificacion(alumnoId, materiaId, nota);
  res.json(data);
};
