const express = require("express");
const connectDB = require("./config/db");
const dotenv= require("dotenv");
const userRouter = require("./routes/user");
dotenv.config({path:"./config/config.env"})
connectDB()
const app = express();
app.use(express.json())
app.get("/",(req,res)=>{
    res.send("Hello")
})

app.use("/students",userRouter)

app.listen(8000,()=>{
    console.log("Server is running");
})
