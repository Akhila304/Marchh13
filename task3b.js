import express from "express";
const app=express();
app.get("/",(req,res)=>{
    console.log(req.body);
     res.send("Welcome to Express Server");

});
app.listen(3000);