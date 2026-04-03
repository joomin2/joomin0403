// 하드웨어와 통신하는 modbusClient.js 파일

const Modbus = require('jsmodbus');
const net = require('net');

const socket = new net.Socket();
const client = new Modbus.client.TCP(socket);

// 기존 socket.connect 아래에 추가 
socket.on('error',(err) => {
    console.log ("아직 모듈장비가 켜지지 않았으니 시뮬레이터 다시작동")
}); 

socket.connect({ host : '127.0.0.1', port : 502}); //테스트용 IP 

const readModbusData = async () => {
    try {
        const res = await client.readHoldingRegisters(0,5);
        return res.response._body.values;
    } catch (err) {
        return null;
    }
};

module.exports = { readModbusData };