#! /usr/bin/env node

const { Client } = require("pg");

const SQL = `
CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  message VARCHAR(255),
  username VARCHAR(255),
  time TIMESTAMP
);

INSERT INTO messages (message, username, time) VALUES
  ('Hello, world!', 'Bryan', '2024-06-01T10:30:00.000Z'),
  ('How is everyone?', 'Odin', '2024-06-01T11:15:00.000Z'),
  ('This is a test message.', 'Damon', '2024-06-02T09:45:00.000Z');
`;

async function main() {
  console.log("seeding...");
  const client = new Client({
    connectionString: "postgresql://potoks:@localhost:5432/message_board",
  });
  await client.connect();
  await client.query(SQL);
  await client.end();
  console.log("done");
}

main();