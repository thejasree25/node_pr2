const firstmodule = require("./first-module"); // ✅ relative path

console.log(firstmodule.add(10, 20));

try {
    console.log("trying to divide by zero");
    let result = firstmodule.divide(0, 10);
    console.log(result);
} catch (error) {
    console.log("caught an error", error.message);
}
//module wrapper
{
    function(exports,require,module,_filename_,_dirname){
        //your code goes here
    }
}