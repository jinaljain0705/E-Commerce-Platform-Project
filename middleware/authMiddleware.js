const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
    const token = req.cookies.token;
    if (!token) {
        return res.status(401).render('login', { error: 'Please sign in to access this feature.' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        res.clearCookie('token');
        return res.status(401).render('login', { error: 'Session expired. Please log in again.' });
    }
};

module.exports = { protect };
