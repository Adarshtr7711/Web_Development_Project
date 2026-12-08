import express from "express";
const app = express();
const port = 3000;

app.listen(port, () => {
    console.log(`servar started at port ${port}`);
})

app.get("/", (req, res) => {
    res.send("hello word");
})

app.get("/contact", (req, res) => {
    res.send("<h3>E-mail : adarshtr7711@gmail.com</h3>");
})

app.get("/about", (req, res) => {
    res.send("<h1>Name : Adarsh T R</h1>");
})


