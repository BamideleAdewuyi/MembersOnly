const express = require("express");
const path = require("node:path");
const app = express();
const membersOnlyRouter = require("./routes/membersOnlyRouter");
const passport = require("passport");
const session = require("express-session");
const secret = process.env.SECRET

app.use(session({ secret: secret, resave: false, saveUninitialized: false }));
app.use(passport.session());

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.static('assets'));
app.use("/", membersOnlyRouter);


app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send("Internal Server Error");
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, (error) => {
    if (error) {
        throw error;
    }
    console.log(`App up and running on ${PORT}`)
});