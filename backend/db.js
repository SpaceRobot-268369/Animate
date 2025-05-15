// db.js
const mysql = require('mysql2');

const pool = mysql.createPool({
  host: 'localhost',
  user: 'myuser',
  password: 'SJNQOIasdfng12390&^123',
  database: 'myappdb'
});

module.exports = pool.promise();