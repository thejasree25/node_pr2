console.log("node module wrapper demo");

// Node.js provides these automatically inside the module wrapper
console.log('__filename:in wrapper explorer', __filename); // absolute path of current file
console.log('__dirname: in wrapper explorer', __dirname);   // absolute path of current folder

// Exporting a greet function
module.exports.greet = function(name) {
    console.log("hello", name);
};
