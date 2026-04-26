const User = require('../models/User');

// Naya User banana (Register)
exports.register = async (req, res) => {
  try {
    const newUser = new User(req.body);
    await newUser.save();
    res.status(201).send("Account Ban Gaya! ✅");
  } catch (err) {
    res.status(400).send("Galti: " + err.message);
  }
};

// Login check karna
exports.login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email, password });

  if (user) {
    res.send("Login Success! 🔓");
  } else {
    res.status(401).send("Ghalat Email ya Password! ❌");
  }
};

// Sab users ko dekhna
exports.getAllUsers = async (req, res) => {
  const users = await User.find();
  res.send(users);
};