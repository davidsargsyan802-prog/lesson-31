const jwt = require('jsonwebtoken');

function IsThere(req, res, next) {
    if (!req.cookies) {
        console.error("CRITICAL ERROR: cookieParser is not included in app.js!");
        return res.redirect('/reg');
    }

    const token = req.cookies.token;

    if (!token) {
        return res.redirect('/reg');
    }

    try {
        const decoded = jwt.verify(token, '1111');

        req.user = decoded; 
        
        return next(); 
    } catch (error) {
        return res.redirect('/login');
    }
}
module.exports = IsThere;