const { body, validationResult, matchedData } = require("express-validator");
const adminPassword = process.env.ADMINPASSWORD;
const passwordErr = "Incorrect password";

const validateAdmin = [
    body("password").trim()
        .matches(adminPassword).withMessage(passwordErr)
]

module.exports = validateAdmin;