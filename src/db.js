const mysql = require('mysql2/promise')

const pool = mysql.createPool({
    host: 'localhost',
    user: 'funcRestaurante',
    password: '987654321',
    database: 'dbRestaurante',
    waitForConnections: true,
    connectionLimit: 10
})

module.exports = pool