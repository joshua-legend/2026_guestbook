import mysql2 from "mysql2/promise";

export const db = await mysql2.createConnection({
  host: "localhost",
  port: 3306,
  user: "root",
  database: "guestbook",
  password: "1234",
});
