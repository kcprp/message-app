const pool = require('./pool')

async function getAllMessages() {
  const { rows } = await pool.query("SELECT * FROM messages")
  return rows
}

async function insertMessage(message_data) {
  const { message, username, time } = message_data;

  await pool.query(
    'INSERT INTO messages (message, username, time) VALUES ($1, $2, $3)',
    [message, username, time]
  );
}

async function getMessageById(id) {
  const { rows } = await pool.query(
    'SELECT * FROM messages WHERE id = $1',
    [id]
  )
  return rows[0] || null;
}

module.exports = {
  getAllMessages, 
  insertMessage,
  getMessageById
}