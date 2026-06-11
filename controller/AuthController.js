const jwt = require('jsonwebtoken');

class AuthController {

    async getRegPage(req, res){
        try {
            res.render('register')
        } catch (error) {
            res.status(400).set({
                'content-type' : 'application/json'
            }).json({ "message" : error.message })
        }
    }

    async PostRegInfo(req, res){
        try {
            const UInfo = await req.app.locals.services.auth.PostRegInfo(req.body);

            res.cookie('token', UInfo, {
                httpOnly: true
            });

            res.redirect('/login');
        } catch (error) {
            res.status(400).set({
                'content-type' : 'application/json'
            }).json({ "message" : error.message })
        }
    }

    async getLoginPage(req, res){
        try {
            res.render('login');
        } catch (error) {
            res.status(400).set({
                'content-type' : 'application/json'
            }).json({ "message" : error.message })
        }
    }

    async PostLoginInfo(req, res){
        try {
            const UInfo = await req.app.locals.services.auth.PostLoginInfo(req.body);

            res.cookie('token', UInfo.token, {
                httpOnly: true
            });

            res.redirect('/')
        } catch (error) {
            res.status(400).set({
                'content-type' : 'application/json'
            }).json({ "message" : error.message })
        }
    }

    async getMainPage (req, res) {
        try {
            const token = req.cookies.token;

            if (!token) {
                return res.redirect('/login');
            }

            const decoded = jwt.verify(token, '1111');

            const user = await req.app.locals.services.auth.getMainPage(decoded.id);
            res.render('index', { user, posts : [1,2,3,4] });
        } catch (error) {
            res.status(400).set({
                'content-type' : 'application/json'
            }).json({ "message" : error.message })
        }
    }

    async logout(req, res) {
        res.clearCookie('token');
        res.redirect('/login');
    }
}

module.exports.auth = new AuthController();