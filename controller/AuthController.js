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

            res.cookie('token', UInfo.token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax',
                maxAge: 24 * 60 * 60 * 1000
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
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax',
                maxAge: 24 * 60 * 60 * 1000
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

            const UserId = req.user.id;

            const user = await req.app.locals.services.auth.getMainPage(UserId);
            const posts = await req.app.locals.services.posts.getPosts();

            res.render('index', { user, posts });
        } catch (error) {
            res.status(400).set({
                'content-type' : 'application/json'
            }).json({ "message" : error.message })
        }
    }

    async authMe(req, res) {
        try {
            const userId = req.user.id;

            const user = await req.app.locals.services.auth.authMe(userId);
            res.json(user);
        } catch (error) {
            res.status(400).json({ "message" : error.message });
        }
    }

    async logout(req, res) {
        try {
            res.clearCookie('token');
            res.redirect('/login');
        } catch (error) {
            res.status(400).set({
                'content-type' : 'application/json'
            }).json({ "message" : error.message })
        }
    }
}

module.exports.auth = new AuthController();