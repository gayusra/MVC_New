const User = require('../models/userModel');
const bcrypt = require('bcryptjs');

exports.registerUser = async (req, res) => {
    const { username, email, password } = req.body;

    // check user exists
    const userExist = await User.findOne({ email });
    if (userExist) return res.send("User already exists");

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
        username,
        email,
        password: hashedPassword
    });

    await newUser.save();
    res.send("Registration successful");
};

exports.loginUser = async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.send("User does not exist");

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.send("Incorrect password");

    // storing username in session
    req.session.username = user.username;

    res.redirect('/dashboard');
};

exports.dashboard = (req, res) => {
    if (!req.session.username) {
        return res.redirect('/login');
    }

    res.render('dashboard', { username: req.session.username });
};