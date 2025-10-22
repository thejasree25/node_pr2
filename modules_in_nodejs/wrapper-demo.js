

const wrapperExplorer = require("./wrapper-explorer");
console.log("Node.js module wrapper demo");

// Special variables provided by Node's module wrapper

console.log('__filename:  in wrapper demo', __filename); // full path of current file
console.log('__dirname: in wrapper demo', __dirname);   // directory of current file
wrapperExplorer.greet("Thejasree");
