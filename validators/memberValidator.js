const { body, validationResult, matchedData } = require("express-validator");
const memberPassword = process.env.MEMBERPASSWORD;
const passwordErr = "Incorrect password"

const validateMember = [
    body("password").trim()
        .matches(memberPassword).withMessage(passwordErr)
]

module.exports = validateMember;