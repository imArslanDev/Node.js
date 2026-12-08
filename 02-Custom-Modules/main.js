const http = require("http");
const greetingMessage = require("./greetings.js");
const math = require("./math.js")

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader("Content-Type", "text/plain");
  res.end("King");
});

console.log(greetingMessage("Arslan"));

server.listen(3000, () => {
  console.log(`Server is listening on http://localhost:3000/`);
});


console.log(math.add(10, 30))
console.log(math.subtract(100, 50))
console.log(math.divide(10, 2))
console.log(math.multiply(4, 10))