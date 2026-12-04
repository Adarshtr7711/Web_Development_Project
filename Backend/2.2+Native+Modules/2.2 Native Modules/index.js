// initializing backend node.js
const fs = require("node:fs");

// creating file and adding data into the file created

// fs.writeFile("Message.txt", "this file is belongs to node", (err) => {
//     if(err) throw err;
//         console.log("file is saved");
// });

//reading a file 

fs.readFile("./Message.txt", "utf-8", (err, data) => {
    if(err) throw err;
        console.log(data);
});