const fs = require("fs");

// 1- Creating a Directory
function createDirectoryAsync() {
  // Create Folder/Directory with Asynchrounous Method: fs.mkdir()
  // fs.mkdir(path/folderName, CallBackFunction)
  fs.mkdir("05-Directories/New-Directory", (error) => {
    if (error) {
      console.log("Error creating directory:", error);
    }
    console.log("Directory Created Successfully");
  });
}

function createDirectorySync() {
  // Create Folder/Directory with Synchrounous Method: fs.mkdirSync()
  fs.mkdirSync("05-Directories/New-Directory-Two");
  console.log("Directory Created Successfully");
}

// 2- Reading a Directory
function readDirectoryAsync() {
  // Read a Folder/Directory using Asynchronous Method
  fs.readdir("./", (error, files) => {
    if (error) {
      console.error("Error reading directory:", error);
    }
    console.log("Directory Content", files);
  });
}

function readDirectorySync() {
  // Read Files using Synchronous method
  const files = fs.readdirSync("./");
  console.log("Directory Content", files);
}

// 3- Checking if a Directory Exists
function directoryExistOrNot(dirName) {
  // Using fs.existsSync() Synchronous Method
  if (fs.existsSync(dirName)) {
    console.log("Directory Exists");
  } else {
    console.log("Directory does not exist");
  }
}

// directoryExistOrNot("04-File-System-Streams")

// 4- Remore a Directory

function removeEmptyDirectory(dirName) {
  // fs.rmdir() only remove empty folders
  fs.rmdir(dirName, (err) => {
    if (err) {
      console.log("Error:", err.message);
    }
  });
  let dirSplit = dirName.split("/");
  console.log(`${dirSplit[1]} Removed Successfully`);
}
// removeEmptyDirectory("05-Directories/New-Directory")

function removeDirectory(dirName) {
  // fs.rm() will remove the directory that contain files
  fs.rm(dirName, { recursive: true }, (err) => {
    if (err) {
      console.log("Error:", err.message);
    } else {
      console.log(`${dirName} Removed Successfully`);
    }
  });
}
// removeDirectory("Test-Directory");

// 5. Rename a directory
function renameDirectory(oldDirName, newDirName) {
  fs.rename(oldDirName, newDirName, (error) => {
    if (error) {
      console.log(`Error: ${error.message}`);
    } else {
      console.log(`${oldDirName} to ${newDirName} renamed successfully`);
    }
  });
}
// renameDirectory("05-Directories/Old-Directory", "05-Directories/New-Directory");

// 6. Getting Directory Stats
function getDirStat(path) {
  fs.stat(path, (error, stats) => {
    if (error) {
      console.log(`Error: ${error.message}`);
    } else {
      console.log(`Stats:`, stats);
      console.log(`Is Folder/Directory:`, stats.isDirectory());
      console.log(`Is File:`, stats.isFile());
    }
  });
}
// getDirStat("05-Directories")
// getDirStat("05-Directories/app.js")

// 7. Watching a Directory
// Now when ver you do something like create or update or delete any file or folder this will tells you
fs.watch("./", (eventType, fileName) => {
    console.log(`Event: ${eventType}`)
    if(fileName) {
        console.log(`FileName: ${fileName}`)
    }
})