const { body, validationResult, matchedData } = require("express-validator");
const blankErr = "cannot be blank"
const titleLengthErr = "Title cannot be more than 25 characters"
const messageLengthErr = "Message cannot be more than 255 characters"

const messageValidator = [
    body("title").trim()
        .isLength({ min: 1 }).withMessage(`Title ${blankErr}`)
        .isLength({ max: 25 }).withMessage(titleLengthErr),
    body("message").trim()
        .isLength({ min: 1 }).withMessage(`Message ${blankErr}`)
        .isLength({ max: 255 }).withMessage(messageLengthErr)
]

module.exports = messageValidator;