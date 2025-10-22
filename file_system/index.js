const fs=require('fs');
const path=require("path");
//currently this colder is not created with the  help of fs module we can create it
const dataFolder=path.join(__dirname,"data");
if(!fs.existsSync(dataFolder)){
    //crete data folder
    fs.mkdirSync(dataFolder);
    console.log("data folder is created");
}
//sync way of creating the file
const filepath=path.join(dataFolder,'example.txt');
fs.writeFileSync(filepath,'hello from node js');
console.log("file created successfully")
const readContentFromFile=fs.readFileSync(filepath,"utf-8");
console.log("file content",readContentFromFile);
fs.appendFileSync(filepath,'\nthis is the new line added to that file')
console.log("new file content was added")
 //async way
 const asyncFilePath=path.join(dataFolder,'asyn-example.txt');
fs.writeFile(asyncFilePath,'Hello,Async node js',(err)=>{
    if(err) throw err;
    console.log("async file is created successfully")
})
fs.readFile(asyncFilePath,'utf8',(err,data)=>{
    if(err) throw err;
    console.log("Async file content",data);
    fs.appendFile(asyncFilePath,'\n this is another line added',(err,data)=>{
        if(err) throw err;
        console.log("new line added to sync file");
        fs.readFile(asyncFilePath,"utf8",(err,updatedData)=>{
            if(err) throw err;
            console.log("updated file content",updatedData)
        })

    
    })
})