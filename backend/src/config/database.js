/**
 * Database Configuration
 * MySQL connection pool for database operations
 */

const mysql = require('mysql2/promise');
const config = require('./config');

// Create connection pool
const pool = mysql.createPool({
  host: config.database.host,
  user: config.database.user,
  password: config.database.password,
  database: config.database.name,
  waitForConnections: true,
  connectionLimit: config.database.connectionLimit || 10,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0,
  timezone: '+07:00' // WIB: driver serialize/parse Date sebagai WIB
});

// Samakan NOW()/CURRENT_TIMESTAMP di sisi MySQL ke WIB per koneksi
pool.pool.on('connection', conn => conn.query("SET time_zone = '+07:00'"));

// Test connection
pool.getConnection()
  .then(connection => {
    console.log('✅ Database connected successfully');
    connection.release();
  })
  .catch(err => {
    console.error('❌ Database connection failed:', err.message);
  });

module.exports = pool;
