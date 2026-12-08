const fs = require("fs");

// fs.readFile(fileName, format, callBackFunction)
fs.readFile("example.txt", "utf-8", (err, data) => {
  if (err) {
    console.error(err);
    return;
  }
  console.log(data);
});

const content = "<h1>Hello World</h1>";

// fs.writeFile(fileName, content, callBackFunction)
fs.writeFile("index.html", content, (err) => {
  if (err) {
    console.error(err);
  }
});
