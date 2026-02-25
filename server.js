const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
    let filePath = path.join(__dirname, req.url === '/' ? 'index.html' : req.url);
    
    fs.readFile(filePath, (error, content) => {
        if (error) {
            if (error.code === 'ENOENT') {
                res.writeHead(404);
                res.end('File not found');
            } else {
                res.writeHead(500);
                res.end('Server Error: ' + error.code);
            }
        } else {
            const ext = path.extname(filePath);
            let contentType = 'text/html';
            if (ext === '.js') contentType = 'text/javascript';
            if (ext === '.css') contentType = 'text/css';
            if (ext === '.xlsx') contentType = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';

            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content, 'utf-8');
        }
    });
});

const PORT = 8080;
const IP = '10.33.56.168'; // 사용자님의 현재 IP

server.listen(PORT, '0.0.0.0', () => {
    console.log(`\n====================================================`);
    console.log(`  사내 네트워크 서버가 구동되었습니다!`);
    console.log(`  동료들이 접속할 주소: http://${IP}:${PORT}`);
    console.log(`====================================================\n`);
    console.log(`이 창을 닫으면 서버가 종료됩니다.`);
});
