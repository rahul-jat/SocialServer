import http from "node:http";

const server = http.createServer((req, res) => {
  res.end("This is http server");
});
server.listen(3000);
