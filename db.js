const mongoose=require("mongoose");
const mongoURl="mongodb://localhost:27017/hotels";
mongoose.connect(mongoURl)
const db=mongoose.connection;
db.on("disconnected",()=>{
    console.log("db disconnected");

})
db.on("error", () => {
    console.log("db error ");

})
db.on("connected", () => {
    console.log("db connected");

})
module.exports=db;
