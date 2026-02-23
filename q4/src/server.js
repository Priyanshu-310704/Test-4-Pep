const express = require("express");
const session = require("express-session");

const app = express();
app.use(express.json());

app.use(session({
  secret: "secretKey",
  resave: false,
  saveUninitialized: true
}));

app.post("/login", (req, res) => {
  const { role } = req.body; 

  if (!role) return res.status(400).json({ message: "Role required" });

  req.session.role = role;
  res.json({ message: `${role} LoggedIn` });
});

function authMiddleware(req, res, next) {
  if (!req.session.role) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  next();
}

app.get("/dashboard", authMiddleware, (req, res) => {
  res.json({ message: `Welcome ${req.session.role}` });
});

app.get("/logout", (req, res) => {
  req.session.destroy();
  res.json({ message: "Logged out successfully" });
});

app.listen(3000);