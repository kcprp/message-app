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
  ('Hello, world!', 'Bryan', '2024-06-01 10:30:00'),
  ('How is everyone?', 'Odin', '2024-06-01 11:15:00'),
  ('This is a test message.', 'Damon', '2024-06-02 09:45:00');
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