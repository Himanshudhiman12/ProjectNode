const jwt = require("jsonwebtoken");
const User = require("../models/user");

const userAuth = async (req, res, next) => {
    try {
        const { token } = req.cookies;
        if (!token) {
            throw new Error("Invalid Token");
        }
        const decodeObject = await jwt.verify(token, "Qwerty@123");
        const { _id } = decodeObject;
        const user = await User.findOne({ _id: _id });
        if (!user) {
            throw new Error("User Not Found");
        }
        req.user = user;
        next();
    } catch (err) {
        res.status(400).send("ERROR :" + err.message);
    }
}
 module.exports = {userAuth,};