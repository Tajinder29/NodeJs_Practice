const MenuItem = require("../models/menu");
const express=require("express");
const router=express.Router();
router.post("/",async(req,res)=>{
    try{
        const data = req.body;
        const newPerson = new Person(data);
        const savedData=await MenuItem.save();
        console.log("data saved successfully ");
        res.status(200).json(savedData);
    }
    catch(err){
        console.log(err);
        res.status(500).json({error:"Internal server error "})
    }
})
router.get("/",async(req,res)=>{
   try{
       const data =await MenuItem.find();
       res.status(200).json(data);
   }
   catch(err){
    console.log(err);
   }

})
module.exports=router;