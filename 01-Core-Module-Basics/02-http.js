const http = require("http")


const server = http.createServer((req, res) => {
    res.statusCode = 200
    res.setHeader("Content-Type", "text/plain")
    res.end("King")
})

server.listen(3000, () => {
    console.log(`Server is listening on http://localhost:3000/`)
})