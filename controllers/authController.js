const User = require('../models/user');

exports.showRegister = (req, res) => res.render('register');
exports.showLogin = (req, res) => res.render('login');

exports.register = async(req, res) => {
    try {
        const user = new User(req.body);
        await user.save();
        res.redirect('/login');
    } catch (err) {
        res.status(400).send('Register failed');
    }
};

exports.login = async(req, res) => {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (!user || !(await user.verifyPassword(password))) {
        return res.status(401).send('Invalid credentials');
    }
    req.session.user = { id: user._id, username: user.username };
    res.redirect('/');
};

exports.logout = (req, res) => {
    req.session.destroy(() => res.redirect('/login'));
};

exports.profile = (req, res) => {
    res.render('profile', { user: req.session.user });
};