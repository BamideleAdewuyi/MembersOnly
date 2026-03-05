const db = require("../db/queries");
const { validationResult, matchedData } = require("express-validator");
const validateUser = require("../validators/userValidator");

function asyncHandler(fn) {
  return function (req, res, next) {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

function homeGet(req, res) {
    res.render("index");
}

const newUserPost = [
  
]

module.exports = {
    homeGet,
    newUserPost
}