const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.getRegister = (req, res) => res.render('register', { error: null });

exports.postRegister = async (req, res) => {
    const { username, password, role } = req.body;
    try {
        let existingUser = await User.findOne({ username });
        if (existingUser) return res.render('register', { error: 'Username is already taken.' });

        const user = new User({ username, password, role });
        await user.save();
        res.redirect('/login');
    } catch (err) {
        res.render('register', { error: err.message });
    }
};

exports.getLogin = (req, res) => res.render('login', { error: null });

exports.postLogin = async (req, res) => {
    const { username, password } = req.body;
    try {
        const user = await User.findOne({ username });
        if (!user) return res.render('login', { error: 'Invalid username or password.' });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.render('login', { error: 'Invalid username or password.' });

        const token = jwt.sign(
            { id: user._id, username: user.username, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '2h' }
        );

        res.cookie('token', token, { httpOnly: true });
        res.redirect('/products');
    } catch (err) {
        res.render('login', { error: err.message });
    }
};

exports.getDashboard = (req, res) => {
    res.render('dashboard');
};

exports.logout = (req, res) => {
    res.clearCookie('token');
    res.redirect('/login');
};
