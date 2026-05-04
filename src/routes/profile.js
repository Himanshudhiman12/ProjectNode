const express = require('express');
const { userAuth } = require('../middleware/auth');
const { validateForgotPassword, validateEditProfile } = require("../utils/validation");
const User = require('../models/user');
const bcrypt = require("bcrypt");
const profileRouter = express.Router();

profileRouter.get("/profile/view", userAuth, async (req, res) => {
    try {
        const user = req.user;
        res.send(user);
    } catch (err) {
        res.status(400).send("ERROR : " + err.message);
    }
})

profileRouter.patch("/forgotPassword", async (req, res) => {
    try {
        // get email , check user exists
        validateForgotPassword(req);
        const { emailId, password, newPassword } = req.body;
        const user = await User.findOne({ emailId: emailId });
        if (!user) {
            throw new Error("EmailId not Valid");
        }
        // compare old pass
        const isPasswordValid = await user.validatePassword(password);
        if (!isPasswordValid) {
            throw new Error("Old Password Mismatch");
        }
        // if new password matches the previous one , it will be true
        const checkNewPassword = await user.validatePassword(newPassword);
        if (checkNewPassword) {
            throw new Error("Can't Set same password as previous");
        }
        const passwordHash = await bcrypt.hash(newPassword, 10);
        user.password = passwordHash;
        await user.save();
        res.send("Password Updated Successfully");

        // take new pass chek strong or not then save......
    } catch (err) {
        res.status(400).send("Error :" + err.message);
    }

})

profileRouter.patch("/profile/edit", userAuth, async (req, res) => {

    //validate body and check which items we can edit
    try {
        const canEdit = validateEditProfile(req);
        if (!canEdit) {
            throw new Error("Edit Not Allowed");
        }
        const { firstName, lastName, emailId, age, gender } = req.body;
        const user = req.user;
        Object.keys(req.body).forEach(key =>{user[key] = req.body[key]});
        await user.save();
        res.send("User Updated Successfully");
    } catch (err) {
        res.status(400).send("Error : " + err.message);
    }
})
// then update the object
module.exports = profileRouter;