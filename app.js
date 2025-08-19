const express = require("express");
const app = express();
const mongoose = require("mongoose");
const bcrypt=require("bcryptjs")

app.use(express.json());

console.log("App file loaded");

const mongoUrl = "mongodb+srv://swethathiru54:swetha26@cluster0.frk346z.mongodb.net/mydatabase?retryWrites=true&w=majority&appName=Cluster0";

mongoose.connect(mongoUrl)
    .then(() => {
        console.log(" Database connected");
    })
    .catch((e) => {
        console.error(" Database connection error:", e);
    });

require("./UserDetails");
const User = mongoose.model("UserInfo");

app.get("/", (req, res) => {
    res.send({ status: "started" });
});

app.post("/register", async (req, res) => {
     console.log("Incoming data:", req.body);
    const { name, companyname, password, country, mobile, message, selectedOptions, agree } = req.body;
const encryptedPaaword=await bcrypt.hash(password,10);
    try {
        await User.create({
            name,
            companyname,
            password:encryptedPaaword,
            country,
            mobile,
            message,
            selectedOptions,
            agree
        });
        res.send({ status: "ok", data: "User Created" });
    } catch (error) {
        console.error(" Error creating user:", error);
        res.send({ status: "error", data: error });
    }
});


app.listen(2610,"0.0.0.0", () => {
    console.log(" Node.js server started on port 2610");
});
app.get("/getAllUser",async(req,res)=>{
    try{
        const allUser=await User.find({});
        res.send({status:"ok",data:allUser});
    }catch(error){
        console.log(error);
    }
});
app.get("/searchUser", async (req, res) => {
  const query = req.query.query;

  try {
    if (!query || query.trim() === "") {
      // 👈 If no search text, return all users
      const allUsers = await User.find({});
      return res.send({ status: "ok", data: allUsers });
    }

    // 👇 If query exists, do regex search
    const users = await User.find({
      $or: [
        { name: { $regex: query, $options: "i" } },
        { companyname: { $regex: query, $options: "i" } },
        { mobile: { $regex: query, $options: "i" } },
      ],
    });

    res.send({ status: "ok", data: users });
  } catch (error) {
    console.error("Search error:", error);
    res.status(500).send({ status: "error", message: "Search failed" });
  }
});
app.delete("/deleteUser/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await User.findByIdAndDelete(id);
    res.send({ status: "ok", data: "User Deleted" });
  } catch (error) {
    console.error("Error deleting user:", error);
    res.send({ status: "error", data: error });
  }
});
// Update user (only name, companyname, mobile)
app.put("/updateUser/:id", async (req, res) => {
  const { name, companyname, mobile } = req.body;
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      { name, companyname, mobile },
      { new: true }
    );
    res.send({ status: "ok", data: updatedUser });
  } catch (error) {
    res.send({ status: "error", data: error });
  }
});