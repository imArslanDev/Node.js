const http = require("http");
const url = require("url");
const queryString = require("querystring")

// Route Handler
const routes = {
  "/": (req, res) => {
    res.writeHead(200, { "content-type": "text/plain" });
    res.end("Welcome to Home Page");
  },
  "/about": (req, res) => {
    res.writeHead(200, { "content-type": "text/plain" });
    res.end("This is the About Page");
  },
  "/notfound": (req, res) => {
    res.writeHead(200, { "content-type": "text/plain" });
    res.end("Page Not Found");
  },
};

/*
// Handle Simple Routes
const server = http.createServer((req, res) => {
  const { pathname } = url.parse(req.url);

  if (routes[pathname]) {
    routes[pathname](req, res);
  } else {
    routes["/notfound"](req, res);
  }
});
*/

/*
// Handle Dynamic Routes
const server = http.createServer((req, res) => {
  const { pathname } = url.parse(req.url);
  if(pathname.startsWith('/user/')) {
    // This will exrract the user id from the URL
    const userId = pathname.split('/')[2]
    res.writeHead(200, {'content-type':'text/plain'})
    res.end(`User Id: ${userId}`)
  } else {
    res.writeHead(404, {'content-type': 'text/plain'})
    res.end('Route  Not Found')
  }
});
*/

/*
// Middleware Function for loging request
function logRequest(req, res, next) {
  console.log(`${req.method} request made to ${req.url}`);
  next(req, res);
}

const server = http.createServer((req, res) => {
  logRequest(req, res, (req, res) => {
    const { pathname } = url.parse(req.url);
    if (pathname.startsWith("/user/")) {
      // This will exrract the user id from the URL
      const userId = pathname.split("/")[2];
      res.writeHead(200, { "content-type": "text/plain" });
      res.end(`User Id: ${userId}`);
    } else {
      res.writeHead(404, { "content-type": "text/plain" });
      res.end("Route  Not Found");
    }
  });
});
*/

// Handle URL-encoded Data 
const server = http.createServer((req, res) => {
  if(req.method === "POST" && req.url === "/submit") {
    let data = ''

    req.on("data", (chunk) => {
      data+=chunk
    })

    req.on('end', () => {
      const parsedData = queryString.parse(data)
      res.writeHead(200, {'content-type':'application/json'})
      res.end(JSON.stringify({message:"Form Data Received", parsedData}))
    })
  }
})


const PORT = 5000;
server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
