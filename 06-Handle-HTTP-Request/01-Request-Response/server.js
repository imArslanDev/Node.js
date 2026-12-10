const http = require("http");
const queryParamsHandler = require("./03-Query-Param");
const getReqHandler = require("./01-GET-Req");
const postReqHandler = require("./02-POST-Req");

const server = http.createServer((req, res) => {
  const parsedUrl = new URL(req.url, `http://${req.headers.host}`);

  if (req.method === "GET" && parsedUrl.pathname === "/search") {
    console.log(req.headers.host);
    return queryParamsHandler(req, res, parsedUrl);
  }

  if (req.method === "GET") return getReqHandler(req, res);
  if (req.method === "POST") return postReqHandler(req, res);

  res.writeHead(405, { "content-type": "text/plain" });
  res.end("Method not Allowed");
});

const PORT = 5000;
server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
