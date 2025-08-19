const mongoose = require("mongoose");

const UserDetailsSchema=new mongoose.Schema({
    name:String,
    companyname:String,
    password:String,
    country:String,
    mobile:String,
    message:String,
    selectedOptions:Array,
    agree:Boolean,
},{
    collection:"UserInfo"
    }
);
mongoose.model("UserInfo",UserDetailsSchema);