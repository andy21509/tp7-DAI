import * as repo from '../repositories/calificacionRepository.js';

export const crearCalificacion = (alumnoId, materiaId, nota) => {
  if (nota < 1 || nota > 10) throw new Error("Nota inválida");
  return repo.createCalificacion(alumnoId, materiaId, nota);
};

export const listarCalificaciones = () => repo.getCalificaciones();
