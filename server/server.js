const express = require("express");
const app = express();

app.use(express.json());

app.get("/",(req,res)=>{
    res.send("API RUNNING");
});

app.listen(5000,()=>{
    consolde.log("server is running on port 5000");
})