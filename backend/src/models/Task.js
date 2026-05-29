const { pool } = require('../config/database');

class Task {
  // Create a new task
  static async create(projectId, title, dueDate = null) {
    const result = await pool.query(
      'INSERT INTO tasks (project_id, title, due_date) VALUES ($1, $2, $3) RETURNING *',
      [projectId, title, dueDate]
    );
    return result.rows[0];
  }

  // Find task by id with project ownership check
  static async findById(id, userId = null) {
    let query = 'SELECT * FROM tasks WHERE id = $1';
    let params = [id];
    
    if (userId) {
      query = `
        SELECT t.* FROM tasks t
        JOIN projects p ON t.project_id = p.id
        WHERE t.id = $1 AND p.user_id = $2
      `;
      params = [id, userId];
    }
    
    const result = await pool.query(query, params);
    return result.rows[0];
  }

  // Get all tasks for a project
  static async findByProject(projectId, userId = null) {
    let query = 'SELECT * FROM tasks WHERE project_id = $1 ORDER BY created_at DESC';
    let params = [projectId];
    
    if (userId) {
      query = `
        SELECT t.* FROM tasks t
        JOIN projects p ON t.project_id = p.id
        WHERE t.project_id = $1 AND p.user_id = $2
        ORDER BY t.created_at DESC
      `;
      params = [projectId, userId];
    }
    
    const result = await pool.query(query, params);
    return result.rows;
  }

  // Update task status
  static async updateStatus(id, status, userId = null) {
    let query = 'UPDATE tasks SET status = $1 WHERE id = $2 RETURNING *';
    let params = [status, id];
    
    if (userId) {
      query = `
        UPDATE tasks t
        SET status = $1
        FROM projects p
        WHERE t.id = $2 AND t.project_id = p.id AND p.user_id = $3
        RETURNING t.*
      `;
      params = [status, id, userId];
    }
    
    const result = await pool.query(query, params);
    return result.rows[0];
  }

  // Update task details
  static async update(id, title, dueDate, userId = null) {
    let query = 'UPDATE tasks SET title = $1, due_date = $2 WHERE id = $3 RETURNING *';
    let params = [title, dueDate, id];
    
    if (userId) {
      query = `
        UPDATE tasks t
        SET title = $1, due_date = $2
        FROM projects p
        WHERE t.id = $3 AND t.project_id = p.id AND p.user_id = $4
        RETURNING t.*
      `;
      params = [title, dueDate, id, userId];
    }
    
    const result = await pool.query(query, params);
    return result.rows[0];
  }

  // Delete task
  static async delete(id, userId = null) {
    let query = 'DELETE FROM tasks WHERE id = $1 RETURNING id';
    let params = [id];
    
    if (userId) {
      query = `
        DELETE FROM tasks t
        USING projects p
        WHERE t.id = $1 AND t.project_id = p.id AND p.user_id = $2
        RETURNING t.id
      `;
      params = [id, userId];
    }
    
    const result = await pool.query(query, params);
    return result.rows[0];
  }

  // Get overdue tasks for a user
  static async getOverdueTasks(userId) {
    const result = await pool.query(
      `SELECT t.*, p.title as project_title 
       FROM tasks t
       JOIN projects p ON t.project_id = p.id
       WHERE p.user_id = $1 
         AND t.status = false 
         AND t.due_date < CURRENT_DATE
       ORDER BY t.due_date ASC`,
      [userId]
    );
    return result.rows;
  }

  // Get tasks due today for a user
  static async getTasksDueToday(userId) {
    const result = await pool.query(
      `SELECT t.*, p.title as project_title 
       FROM tasks t
       JOIN projects p ON t.project_id = p.id
       WHERE p.user_id = $1 
         AND t.status = false 
         AND t.due_date = CURRENT_DATE
       ORDER BY t.created_at DESC`,
      [userId]
    );
    return result.rows;
  }
}

module.exports = Task;