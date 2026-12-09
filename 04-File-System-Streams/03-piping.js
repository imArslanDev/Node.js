const fs = require("fs");

const readableStream = fs.createReadStream("04-File-System-Streams/example.txt");
const writeableStream = fs.createWriteStream("04-File-System-Streams/example-output.txt");

readableStream.pipe(writeableStream);

writeableStream.on("finish", () => {
  console.log("File Copied Successfully");
});

/*
Logic: Read the file from example.txt and write it into example-output.txt using Piping
This is how we can use pipe to connect multiple streams together
*/
