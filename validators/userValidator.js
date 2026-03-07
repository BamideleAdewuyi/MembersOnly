const { body, validationResult, matchedData } = require("express-validator");
const db = require("../db/queries");

const alphaErr = "must only contain letters and spaces";
const lengthErr = "cannot be blank";
const usernameErr = "can only contain letters and numbers";
const passwordErr = "must be 8 characters and contain at least one letter and one number";
const confirmPasswordErr = "Passwords do not match";
const usernameInUseErr = "Username already in use";

const validateUser = [
    body("firstName").trim()
        .matches(/^[a-zA-Z\s]+$/, 'i').withMessage(`First name ${alphaErr}`)
        .isLength({ min: 1 }).withMessage(`First name ${lengthErr}`),
    body("lastName").trim()
        .matches(/^[a-zA-Z\s]+$/, 'i').withMessage(`Last name ${alphaErr}`)
        .isLength({ min: 1 }).withMessage(`Last name ${lengthErr}`),
    body("username").trim()
        .matches(/^[a-zA-Z0-9]+$/, 'i').withMessage(`Username ${usernameErr}`)
        .isLength({ min: 1 }).withMessage(`Username ${lengthErr}`)
        .custom(async value => {
            const user = await db.findUserByUsername({ username: value });
            if (user.length > 0) {
                throw new Error(usernameInUseErr);
            }
        }),
    body("password").trim()
        .matches(/^(?=.*[a-zA-Z])(?=.*\d)[a-zA-Z\d]{8,}$/, "i").withMessage(`Password ${passwordErr}`),
    body("confirmPassword").trim()
        .custom((value, { req }) =>  value === req.body.password).withMessage(confirmPasswordErr)
];

module.exports = validateUser;