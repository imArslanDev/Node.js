// Example: http://localhost:5000/search?data=1234
// Here "data" is the key and "1234" is the value

function queryParamsHandler(req, res, parsedUrl) {
  const urlObj = parsedUrl || new URL(req.url, `http://${req.headers.host}`);
  const queryObject = Object.fromEntries(urlObj.searchParams.entries());

  // Read About Res Headers: Custom Headers
  res.writeHead(200, {
    "content-type": "application/json",
    "custom-header": "Node JS Server",
    "custom-tracking": "1234"
  });
  // Convert object to a JSON string before sending the response
  res.end(JSON.stringify({ message: "Query recieved", queryObject }));
}

module.exports = queryParamsHandler;
