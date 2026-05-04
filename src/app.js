const express = require('express');
const connectDB = require('./config/database');
const app = express();
const User = require("./models/user");
const bcrypt = require('bcrypt');
var cookieParser = require('cookie-parser');
const {userAuth} = require("./middleware/auth");
const authRouter = require("./routes/auth");
const profileRouter = require("./routes/profile");
const userRouter = require("./routes/user");



connectDB().then(() => {
    console.log("Database Connected Successfully");
    app.listen(3000, () => {
        console.log("Server is Up and Running on Port 3000");
    });
})
app.use(express.json());
app.use(cookieParser())
app.use("/", profileRouter);
app.use("/", authRouter);
app.get("/getFeed", userAuth, async (req, res) => {
    try {
        const getFeed = await User.find();
        if (getFeed.length === 0) {
            res.status(400).send("Something went wrong");
        } else {
            res.send({ "Users": getFeed });
        }
    } catch (err) {
        res.status(501).send("ERROR :" + err.message);
    }
});
app.delete("/deleteUser", userAuth, async (req, res) => {
    const userId = req.body.userId;
    try {
        const deleteUser = await User.findByIdAndDelete(userId);
        res.send("User Deleted Sucessfully");

    } catch (err) {
        res.status(501).send("ERROR :" + err.message);
    }
})



