const pool = require("./pool");

async function createNewUser({ firstName, lastName, username, password }) {
    await pool.query("INSERT INTO users (first_name, last_name, username, password, membership_status, is_admin) VALUES ($1, $2, $3, $4, $5, $6)", [firstName, lastName, username, password, 0, 0]);
}

async function findUserByUsername({ username }) {
    const { rows } = await pool.query("SELECT * FROM users WHERE username = $1", [username]);
    return rows;
}

async function getAllMessages() {
    const { rows } = await pool.query("SELECT messages.id, users.username, messages.title, messages.message, messages.timestamp FROM users JOIN users_messages ON users.id = users_messages.user_id JOIN messages ON messages.id = users_messages.message_id;");
    return rows;
}

async function findUserById(id) {
    const { rows } = await pool.query("SELECT * FROM users WHERE id = $1", [id])
    return rows;
}

async function addMember({ id }) {
    await pool.query("UPDATE users SET membership_status = TRUE WHERE id = $1", [id])
}

async function addAdmin({ id }) {
    await pool.query("UPDATE users SET is_admin = TRUE WHERE id = $1", [id]);
}

async function assignMessageToUser({ userId, messageId }) {
    await pool.query("INSERT INTO users_messages (user_id, message_id) VALUES ($1, $2)", [userId, messageId]);
}

async function addMessage({ userId, title, message }) {
    const { rows } = await pool.query("INSERT INTO messages (title, message) VALUES ($1, $2) RETURNING id", [title, message]);
    const messageId = rows[0].id;
    await assignMessageToUser({ userId, messageId });
}

async function deleteMessage( { id }) {
    await pool.query("DELETE FROM messages WHERE id = $1", [id]);
}

module.exports = {
    createNewUser,
    findUserByUsername,
    findUserById,
    addMember,
    addAdmin,
    addMessage,
    deleteMessage,
    getAllMessages
}