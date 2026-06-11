const jwt = require('jsonwebtoken');

const checkAuth = (req, res, next) => {
    const token = (req.headers.authorization || '').replace(/^Bearer\s+/i, '');

    const { id } = jwt.verify(token, '1111');
    
    res.locals.id = id;
    next();
}

module.exports = checkAuth;