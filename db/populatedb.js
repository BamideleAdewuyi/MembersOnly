#! /usr/bin/env node

const { Client } = require("pg");

const SQL = `
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    first_name VARCHAR ( 255 ),
    last_name VARCHAR ( 255 ),
    username VARCHAR ( 255 ) UNIQUE,
    password VARCHAR ( 255 ),
    membership_status BOOL,
    is_admin BOOL
);

CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    title VARCHAR ( 255 ),
    message VARCHAR ( 255 ),
    timestamp DATE NOT NULL DEFAULT CURRENT_DATE
);

CREATE TABLE IF NOT EXISTS users_messages (
    user_id INTEGER NOT NULL,
    message_id INTEGER NOT NULL,
    PRIMARY KEY (user_id, message_id),
    CONSTRAINT fk_users FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT fk_messages FOREIGN KEY (message_id) REFERENCES messages(id) ON DELETE CASCADE
);

`;

async function main() {
  const DB_URL = process.argv[2];
  if (!DB_URL) {
    console.error("No database url provided.");
    process.exit(1);
  }
  console.log("seeding...");
  const client = new Client({
    connectionString: DB_URL,
    ssl: DB_URL.includes("render.com")
    ? { rejectUnauthorized: false}
    : false,
  });
  await client.connect();
  await client.query(SQL);
  await client.end();
  console.log("done");
}

main();