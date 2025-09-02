// db.js
const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

module.exports = pool;

// Test the connection immediately after the pool is created
pool.getConnection()
  .then(connection => {
    console.log('Successfully connected to the database!');
    connection.release(); // Release the connection after test
  })
  .catch(err => {
    console.error('Error connecting to the database:', err);
  });
