import http from "node:http";

const server = http.createServer((req, res) => {
  if (req.url === "/hello") {
    console.log("Route - ", req.url);
    res.end("Http server '/hello' route");
  } else if (req.url === "/test") {
    console.log("Route - ", req.url);
    res.end("Http server '/test' route .... testing");
  } else {
    console.log("Route - ", req.url);
    res.end("This is http server '/' route");
  }
});
server.listen(3000);
