const http = require('http');

const PORT = 3000;

http.createServer((req, res) => {
  res.writeHead(200, {'Content-Type': 'text/plain'});
  res.end('Day 51 - Deploy auto OK!\n');
}).listen(PORT);

console.log(`Server running on port ${PORT}`);
