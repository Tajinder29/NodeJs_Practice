const mongoose=require("mongoose");
const menuItemSchema=new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    taste: {
        type: String,
        enum:["sweet","sour","spicy"],
        required: true
    },
    is_drink:{
        type:Boolean,
        default:false
    },
    ingredients:{
        type:[String],
        default:[]
    }

})
const MenuItem = mongoose.model("menuItem", menuItemSchema);
module.exports=MenuItem;