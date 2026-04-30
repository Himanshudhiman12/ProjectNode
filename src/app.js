const express = require('express');
const connectDB =  require('./config/database');
const app = express();
const User =  require("./models/user");
connectDB().then(() =>{
    console.log("Database Connected Successfully");
    app.listen(3000, () => {
        console.log("Server is Up and Running on Port 3000");
    });
})
app.post("/signup", async (req,res) =>{


    const user =  new User ({
        firstName : "Himanshu",
        lastName : "Dhiman",
        emailId : "himanshu.dhiman@gmail.com",
        password :"QWERTY@123"
    });
    try{
        await user.save();
        res.send("User Created Successfully");
    } catch{(err) =>{
        res.status(501).send("Something went wrong", err.message);
    }

    }
    
})

