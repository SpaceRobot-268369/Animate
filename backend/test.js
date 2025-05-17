require('dotenv').config();
const mysql = require('mysql2/promise');

async function testConnection() {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME
    });

    console.log('✅ MySQL 连接成功！');
    await connection.end();
  } catch (error) {
    console.error('❌ MySQL 连接失败：', error);
  }
}

testConnection();
