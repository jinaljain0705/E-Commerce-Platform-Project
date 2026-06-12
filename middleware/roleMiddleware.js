const authorize = (...roles) => {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).send('Access Denied: You do not possess the required permissions.');
        }
        next();
    };
};

module.exports = { authorize };
