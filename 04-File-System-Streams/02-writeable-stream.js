const fs = require("fs")

// fs.createReadStream(fileName)

const writeableStream = fs.createWriteStream('04-File-System-Streams/output.html')

writeableStream.write("<!-- Comment  -->")
writeableStream.write(`
   <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>From Node.js</title>
</head>
<body>
    <h1>Welcome</h1>
</body>
</html>
    `)
writeableStream.end()

writeableStream.on("finish", () => {
    console.log("Finished writing to the file")
})

/*
Key Point to remeber here:
This createWriteStream will help us to write the file in chunks
and we can also subscribe the events like close, drain, pipe, unpipe, finish etc 
that will help us to write file efficiently
this is how we can write any file using readable stream
*/
