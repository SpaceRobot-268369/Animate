// backend/db.js

const mysql = require('mysql2/promise');

// another account for the database, not used in the production version
// const db = mysql.createPool({
//   host: '127.0.0.1',
//   user: 'webuser',
//   port: 3307,
//   password: 'asdlgb61AD23@a',
//   database: 'myappdb'
// });



const db = mysql.createPool({
  host: '127.0.0.1',
  user: 'myuser',
  port: 3306, // ‼️ this needs to be changed to 3306 for the production version, since the actual database port on the server is 3306
  password: `SJNQOIasdfng12390&^123`,
  database: 'myappdb'
});

module.exports = db;

