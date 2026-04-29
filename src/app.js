const express = require('express');
const app = express();
app.use("/test",(req,res) => {
res.send("Hello From The Server");
})
app.use("/test",(req,res) => {
    res.send("Hello From The Server");
    })
    app.use("/hello",(req,res) => {
        res.send("Hello Hello Hello");
        })
        app.use("/empty",(req,res) => {
            res.send("Yet to be decided");
            })
app.listen(3000 , () => {
    console.log("Server is Up and Running on Port 3000");
});