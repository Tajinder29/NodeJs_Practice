const mongoose=require("mongoose");
const personSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    age:{
        type:Number
    },
    work:{
        type:String,
        enum:['chef','waiter','manager'],
        required: true
    },
    mobile:{
        type:String,
        required:true
    },
    emailId:{
        type:String,
        required:true,
        unique:true
    }
})
const Person = mongoose.model("Person",personSchema);
module.exports=Person; 