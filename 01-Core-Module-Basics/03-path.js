const path = require("path")
 
const directory = '/user/local'
const fileName = 'pathModuleExample.txt'
const fullPath = path.join(directory, fileName)
console.log(fullPath)