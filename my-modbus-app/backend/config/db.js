// db 연결 db.js 파일 

const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host : 'localhost',
    user : 'root',
    password : '0000',
    database : 'yuil_db'
});

module.exports = pool;