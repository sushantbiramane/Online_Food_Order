// db.js
// const mysql = require("mysql2/promise");

// const pool = mysql.createPool({
//   host: "localhost",      // your MySQL host
//   user: "root",           // your MySQL username
//   password: "yourpassword", // your MySQL password
//   database: "zomato_db",  // database name (we’ll create it next)
// });

module.exports = pool;
const mysql = require('mysql2');

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',        // your MySQL username
  password: 'password', // your MySQL password
  database: 'zomato_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

module.exports = pool.promise();
