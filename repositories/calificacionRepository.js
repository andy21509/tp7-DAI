import pool from '../db.js';

export const createCalificacion = async (alumnoId, materiaId, nota) => {
  const res = await pool.query(
    'INSERT INTO calificaciones(alumno_id, materia_id, nota) VALUES($1,$2,$3) RETURNING *',
    [alumnoId, materiaId, nota]
  );
  return res.rows[0];
};

export const getCalificaciones = async () => {
  const res = await pool.query(`
    SELECT a.nombre as alumno, m.nombre as materia, c.nota
    FROM calificaciones c
    INNER JOIN alumnos a ON a.id = c.alumno_id
    INNER JOIN materias m ON m.id = c.materia_id
  `);
  return res.rows;
};
