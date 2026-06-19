import * as service from '../services/materiaService.js';

export const getMaterias = async (req, res) => {
  const data = await service.listarMaterias();
  res.json(data);
};

export const postMateria = async (req, res) => {
  const { nombre } = req.body;
  const data = await service.crearMateria(nombre);
  res.json(data);
};
