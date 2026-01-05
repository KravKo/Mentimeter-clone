//import here
import express from 'express';

//declare variables
const app = express();
const PORT = 8000;

//server start
app.listen(PORT, ()=>{
    console.log(`Server started at port http://localhost:${PORT}`)
})

app.get("/", (req,res)=>{
    res.send("Welcome to the home page of the mentimeter")
})