const pool = require("./pool");

async function createNewUser({firstName, lastName, username, password}) {
    await pool.query("INSERT INTO users (first_name, last_name, username, password, membership_status, is_admin) VALUES ($1, $2, $3, $4, $5, $6)", [firstName, lastName, username, password, 0, 0]);
}

module.exports = {
    createNewUser,
}