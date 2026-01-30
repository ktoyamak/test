// Node.js の簡単なWebサーバー
const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Hello from Node.js!abcdef");
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
