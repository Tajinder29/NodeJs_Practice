const express=require("express");
const router=express.Router();
const Person=require("../models/person");
router.post("/",async(req,res)=>{
    try{
        const data = req.body;
        const newPerson = new Person(data);
        const savedData=await newPerson.save();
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
       const data =await Person.find();
       res.status(200).json(data);
   }
   catch(err){
    console.log(err);
   }

})
router.get("/:worktype",async(req,res)=>{
    try{
        const workType = req.params.worktype;
        if (workType === "chef" || workType === "manager" || workType === "waiter") {
            const data = await Person.find({ work: workType });
            console.log("found workshef");
            res.status(200).json(data);
        }
        else {
            res.status(404).json({ error: 'Invalid workType' })
        }
    }
    catch(err){
        console.log(err);
        res.status(500).json({err:"internal server error "})
    }
})
router.put("/:id",async(req,res)=>{
    try{
        const id=req.params.id;
        const bodyData=req.body;
        const updated=await Person.findByIdAndUpdate(id,bodyData);
        if(!updated){
            res.status(404).json({err:"person not found"});
        }
        console.log("updated");
        res.status(200).json(updated);
    }
    catch (err) {
        console.log(err);
        res.status(500).json({ err: "internal server error " })
    }

})
module.exports=router;
