const fs = require("fs");
const readLineModule = require("readline")

const readableStream = fs.createReadStream("04-File-System-Streams/multi-line.txt");

const readLine = readLineModule.createInterface({input:readableStream })

readLine.on("line", (line) => {
  console.log(line)
})


readLine.on("close", () => {
  console.log("Finished Processing the file")
})

/*
Logic: Perform Operations On Large Files
Suppose wh ha ve 10GB Data and we have to perofrm operation on the data
in that case we can use this readLine and readableStream together to perform
operation on the larger file it will help us to manage memory efficiently, Faster processing, 
Event Driven that will help us to stream the data on the basis of the event
*/
