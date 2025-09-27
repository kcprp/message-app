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

module.exports = {
  getAllMessages, 
  insertMessage,
}