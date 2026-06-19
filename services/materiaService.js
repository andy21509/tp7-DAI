import * as repo from '../repositories/materiaRepository.js';

export const listarMaterias = () => repo.getMaterias();

export const crearMateria = (nombre) => {
  if (!nombre) throw new Error("Nombre requerido");
  return repo.createMateria(nombre);
};
