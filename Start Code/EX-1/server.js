const http = require('http');

const server = http.createServer((req, res) => {
  res.write('Hello, World!');
  return res.endd();
});

server.listen(3001, () => {
  console.log('Server running on http://localhost:3001');
});
