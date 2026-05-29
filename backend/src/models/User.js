const { pool } = require('../config/database');

class User {
  // Create a new user
  static async create(email, hashedPassword) {
    const result = await pool.query(
      'INSERT INTO users (email, password) VALUES ($1, $2) RETURNING id, email, created_at',
      [email, hashedPassword]
    );
    return result.rows[0];
  }

  // Find user by email
  static async findByEmail(email) {
    const result = await pool.query(
      'SELECT * FROM users WHERE email = $1',
      [email]
    );
    return result.rows[0];
  }

  // Find user by id
  static async findById(id) {
    const result = await pool.query(
      'SELECT id, email, created_at FROM users WHERE id = $1',
      [id]
    );
    return result.rows[0];
  }

  // Get all projects for a user
  static async getProjects(userId) {
    const result = await pool.query(
      'SELECT * FROM projects WHERE user_id = $1 ORDER BY created_at DESC',
      [userId]
    );
    return result.rows;
  }

  // Delete user and all associated data (cascade will handle projects and tasks)
  static async delete(id) {
    const result = await pool.query(
      'DELETE FROM users WHERE id = $1 RETURNING id',
      [id]
    );
    return result.rows[0];
  }

  // Update user email
  static async updateEmail(id, newEmail) {
    const result = await pool.query(
      'UPDATE users SET email = $1 WHERE id = $2 RETURNING id, email',
      [newEmail, id]
    );
    return result.rows[0];
  }

  // Update user password
  static async updatePassword(id, newHashedPassword) {
    const result = await pool.query(
      'UPDATE users SET password = $1 WHERE id = $2 RETURNING id',
      [newHashedPassword, id]
    );
    return result.rows[0];
  }
}

module.exports = User;