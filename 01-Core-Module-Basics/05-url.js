// const url = require("url")

const myURL = new URL(`https://example.com:5000/path/name?query=hello#king`)
console.log("Host:", myURL.host)
console.log("Pathname:", myURL.pathname)
console.log("Search Params:", myURL.searchParams.get('query'))