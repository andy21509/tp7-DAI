import pool from '../db.js';

export const getMaterias = async () => {
  const res = await pool.query('SELECT * FROM materias');
  return res.rows;
};

export const createMateria = async (nombre) => {
  const res = await pool.query(
    'INSERT INTO materias(nombre) VALUES($1) RETURNING *',
    [nombre]
  );
  return res.rows[0];
};
