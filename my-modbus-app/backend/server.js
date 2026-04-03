const express = require('express');
const cors = require('cors');
const pool = require('./config/db');
const { readModbusData } = require('./services/modbusClient');

// express cors 미들웨어 
const app = express();
app.use(cors());

setInterval(async () => {
    const data = await readModbusData();
    if (data) {
        console.log('데이터 수집 중 : ', data[0]);
        await pool.query('INSERT INTO modbus_logs (value) VALUES (?) ',[data[0]]);
    }
}, 1000);

app.get('/api/latest', async (req , res) => {
    const[rows] = await pool.query('SELECT * FROM modbus_logs ORDER BY id DESC LIMIT 1');
    res.json(rows[0] || { value : 0}); 
});

app.listen(3001, () => console.log ('서버 대기중 (3001) '))