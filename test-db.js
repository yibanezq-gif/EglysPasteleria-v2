require('dotenv').config();
const db = require('./src/services/db');

async function testDB() {
  try {
    const [rows] = await db.execute('SELECT correo, contrasena FROM usuarios WHERE correo = "amc@gmail.com"');
    console.log('Usuario encontrado:', rows[0]);
  } catch (error) {
    console.error('Error:', error);
  }
}

testDB();