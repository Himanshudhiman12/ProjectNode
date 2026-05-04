const validator = require('validator');
const validateSignUp = (req) => {
    const { firstName, lastName, emailId, password } = req.body;

    if (!firstName || !lastName) {
        throw new Error("Not a Valid Name");
    }
    if (!validator.isEmail(emailId)) {
        throw new Error("Not a Valid EmailId");
    }
    if (!validator.isStrongPassword(password)) {
        throw new Error("Please Enter a Strong Password");
    }

}
const validateForgotPassword = (req) => {
    const { emailId, password, newPassword } = req.body;

    if (!validator.isEmail(emailId)) {
        throw new Error("Not a Valid EmailId");
    }
    if (!validator.isStrongPassword(password) || !validator.isStrongPassword(newPassword)) {
        throw new Error("Please Enter a Strong Password");
    }

}

const validateEditProfile = (req) => {
    const { firstName, lastName } = req.body;

    if (!firstName || !lastName) {
        throw new Error("Not a Valid Name");
    }
    const validFields = ["firstName", "lastName", "age", "gender"];

    const isEditAllowed = Object.keys(req.body).every(field => { return validFields.includes(field) });
    return isEditAllowed;
}
module.exports = { validateSignUp, validateForgotPassword, validateEditProfile };
