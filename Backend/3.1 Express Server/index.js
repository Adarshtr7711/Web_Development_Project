import express from "express";
const app = express();
var port = 3000;

app.listen(port, () => {
    console.log(`server running on port ${port}.`);
})