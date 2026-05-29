const { pool } = require('../config/database');

class Project {
  // Create a new project
  static async create(userId, title, description) {
    const result = await pool.query(
      'INSERT INTO projects (user_id, title, description) VALUES ($1, $2, $3) RETURNING *',
      [userId, title, description || null]
    );
    return result.rows[0];
  }

  // Find project by id
  static async findById(id) {
    const result = await pool.query(
      'SELECT * FROM projects WHERE id = $1',
      [id]
    );
    return result.rows[0];
  }

  // Get all projects for a user
  static async findByUser(userId) {
    const result = await pool.query(
      'SELECT * FROM projects WHERE user_id = $1 ORDER BY created_at DESC',
      [userId]
    );
    return result.rows;
  }

  // Update project
  static async update(id, title, description) {
    const result = await pool.query(
      'UPDATE projects SET title = $1, description = $2 WHERE id = $3 RETURNING *',
      [title, description, id]
    );
    return result.rows[0];
  }

  // Delete project (tasks will be deleted automatically due to CASCADE)
  static async delete(id, userId) {
    const result = await pool.query(
      'DELETE FROM projects WHERE id = $1 AND user_id = $2 RETURNING id',
      [id, userId]
    );
    return result.rows[0];
  }

  // Get project with all its tasks
  static async getProjectWithTasks(id, userId) {
    const projectResult = await pool.query(
      'SELECT * FROM projects WHERE id = $1 AND user_id = $2',
      [id, userId]
    );
    
    if (projectResult.rows.length === 0) {
      return null;
    }
    
    const tasksResult = await pool.query(
      'SELECT * FROM tasks WHERE project_id = $1 ORDER BY created_at DESC',
      [id]
    );
    
    return {
      ...projectResult.rows[0],
      tasks: tasksResult.rows
    };
  }

  // Get project statistics
  static async getStats(id, userId) {
    const result = await pool.query(
      `SELECT 
        COUNT(*) as total_tasks,
        SUM(CASE WHEN status = true THEN 1 ELSE 0 END) as completed_tasks,
        SUM(CASE WHEN status = false THEN 1 ELSE 0 END) as pending_tasks
       FROM tasks t
       JOIN projects p ON t.project_id = p.id
       WHERE p.id = $1 AND p.user_id = $2`,
      [id, userId]
    );
    return result.rows[0];
  }
}

module.exports = Project;