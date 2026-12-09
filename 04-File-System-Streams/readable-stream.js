const fs = require("fs")

// fs.createReadStream(fileName, encodingOfTheFileType)
const readableStream =  fs.createReadStream('04-File-System-Streams/example.txt', {encoding: "utf8"})

readableStream.on("data", (chunk) => {
    console.log(chunk)
})

readableStream.on("end", () => {
    console.log("Finished reading the file.")
})

readableStream.on("error", (err) => {
    console.error("Error:", err)
})

/*
Key Point to remeber here:
This createReadStream will help us to read the file in chunks
and we can also subscribe the events like data, end, error 
that will help us to read file efficiently
this is how we can read any file using readable stream
*/
