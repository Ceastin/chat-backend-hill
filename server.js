const express=require("express");
const http=require("http");
const mongoose=require("mongoose");
const webSocket=require("ws");
const initWebSocket=require("./socket/chatSocket");

const app=express();
app.use(express.json());


const server=http.createServer(app);

const wss=new webSocket.Server({server});
initWebSocket(wss);

mongoose.connect("mongodb+srv://22bai71105:u6DxQwUonTEUwFwb@cluster0.vrs2v.mongodb.net/HillHikesUserInfo").then(()=>console.log("Mongo DB connected")).catch((err)=>console.log(err));
server.listen(5000,()=>{console.log("server running on port 5000")});