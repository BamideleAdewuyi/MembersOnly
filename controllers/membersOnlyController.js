const db = require("../db/queries");

function asyncHandler(fn) {
  return function (req, res, next) {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

function homeGet(req, res) {
    res.render("index");
}

module.exports = {
    homeGet
}