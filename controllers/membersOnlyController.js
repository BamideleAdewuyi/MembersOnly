const db = require("../db/queries");
const { validationResult, matchedData } = require("express-validator");
const validateUser = require("../validators/userValidator");
const validateMember = require("../validators/memberValidator");
const validateMessage = require("../validators/messageValidator");
const validateAdmin = require("../validators/adminValidator");
const bcrypt = require("bcryptjs");

function asyncHandler(fn) {
  return function (req, res, next) {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

async function homeGet(req, res) {
  const messages = await db.getAllMessages();
    res.render("index", {
      user: req.user,
      messages: messages
    });
}

function logInGet(req, res) {
  res.render("logIn");
}

function logOutGet(req, res, next) {
  req.logout((err) => {
    if (err) {
      return next(err);
    }
    res.redirect("/");
  })
}

function signUpGet(req, res) {
  res.render("signUp");
}

function memberSignUpGet(req, res) {
  res.render("memberSignUp", {
    user: req.user
  });
}

function adminSignUpGet(req, res) {
  res.render("adminSignUp", {
    user: req.user
  })
}

function newMessageGet(req, res) {
  res.render("newMessage", {
    user: req.user
  });
}

const newUserPost = [
  validateUser,
  asyncHandler(async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render("signUp", {
        errors: errors.array()
      })
    }
    
    const { firstName, lastName, username, password } = matchedData(req);
    const hashedPassword = await bcrypt.hash(password, 10);
    
    await db.createNewUser({ firstName, lastName, username, password: hashedPassword });
    res.redirect("/logIn");
  })
]

const newMemberPost = [
  validateMember,
  asyncHandler(async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render("memberSignUp", {
        user: req.user,
        errors: errors.array()
      })
    }
    const id = req.user.id;
    await db.addMember({ id });
    res.redirect("/");
  })
]

const newAdminPost = [
  validateAdmin,
  asyncHandler(async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render("adminSignUp", {
        user: req.user,
        errors: errors.array()
      })
    }
    const id = req.user.id;
    await db.addAdmin({ id });
    res.redirect("/");
  })
]

const newMessagePost = [
  validateMessage,
  asyncHandler(async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render("newMessage", {
        user: req.user,
        errors: errors.array()
      })
    }

    const { title, message } = matchedData(req);
    const userId = req.user.id;
    await db.addMessage({ userId, title, message })
    res.redirect("/");
  })
]

const deleteMessagePost = asyncHandler(async (req, res) => {
  const id = req.params.id;
  if (req.user.is_admin) {
    await db.deleteMessage({ id });
    res.redirect("/");
  } else {
    res.status(403).redirect("/");
  }
})

module.exports = {
    homeGet,
    newUserPost,
    signUpGet,
    logInGet,
    logOutGet,
    memberSignUpGet,
    adminSignUpGet,
    newMemberPost,
    newAdminPost,
    newMessageGet,
    newMessagePost,
    deleteMessagePost
}