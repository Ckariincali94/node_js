import pool from '../config/database.js';

class TeamModel {
  // CREATE - Add new team
  static async create(teamData) {
    const [result] = await pool.execute(
      'INSERT INTO teams (name, description, department, created_at) VALUES (?, ?, ?, NOW())',
      [teamData.name, teamData.description, teamData.department]
    );
    return { id: result.insertId, ...teamData };
  }

  // READ - Get all teams
  static async findAll() {
    const [rows] = await pool.execute('SELECT * FROM teams ORDER BY created_at DESC');
    return rows;
  }

  // READ - Get single team by ID
  static async findById(id) {
    const [rows] = await pool.execute('SELECT * FROM teams WHERE id = ?', [id]);
    return rows[0] || null;
  }

  // UPDATE - Update team
  static async update(id, teamData) {
    const [result] = await pool.execute(
      'UPDATE teams SET name = ?, description = ?, department = ? WHERE id = ?',
      [teamData.name, teamData.description, teamData.department, id]
    );
    return result.affectedRows > 0;
  }

  // DELETE - Remove team
  static async delete(id) {
    const [result] = await pool.execute('DELETE FROM teams WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }
}

export default TeamModel;