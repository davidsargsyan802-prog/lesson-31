class PostController {
    async createPost(req, res) {
        try {
            await req.app.locals.services.posts.createPost({
                title : req.body.title,
                body : req.body.body,
                user : req.user.id
            });

            res.redirect('/');
        } catch (error) {
            res.status(400).set({
                'content-type' : 'application/json'
            }).json({
                message : error.message
            })
        }
    }

    async openPost(req, res) {
        try {
            const post = await req.app.locals.services.posts.openPost(
                req.params.id,
                req.user.id
            );

            res.json(post);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }
}

module.exports.post = new PostController()