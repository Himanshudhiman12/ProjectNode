const express = require("express");
const authRouter = express.Router();
const { validateSignUp, validateForgotPassword } = require("../utils/validation");
const bcrypt = require("bcrypt");
const User = require("../models/user");
authRouter.post("/signup", async (req, res) => {
    try {
        validateSignUp(req);
        const { firstName, lastName, emailId, password } = req.body;
        const passwordHash = await bcrypt.hash(password, 10);
        const user = new User({ firstName, lastName, emailId, password: passwordHash });
        await user.save();
        res.send("User Created Successfully");
    } catch (err) {
        if (err.code == "11000") {
            res.status(502).send(`User Already Exists with email ${err.keyValue.emailId}`);
            return;
        }
        res.status(501).send("ERROR :" + err.message);
    }
});

authRouter.post("/login", async (req, res) => {
    try {
        const { emailId, password } = req.body;
        const user = await User.findOne({ emailId: emailId });
        if (!user) {
            throw new Error("Invalid Credentials");
        }
        const isPasswordValid = await user.validatePassword(password);

        if (isPasswordValid) {
            const token = await user.getJwt();
            res.cookie('token', token, { expires: new Date(Date.now() + 8 * 3600000) });
            res.send("Login Successful");
        } else {
            throw new Error("Invalid Credentials");
        }
    } catch (err) {
        res.status(501).send({ "Error": err.message });
    }
})

authRouter.post("/logout", async (req, res) => {
    try {
        res.cookie('token', null, { expires: new Date(Date.now()) }).send("logged out Succesfully");

    } catch (err) {
        res.status(400).send("Error :" + err.message);
    }
})

module.exports = authRouter;