const express = require('express');
const { auth } = require('../controller/AuthController');
const { post } = require('../controller/PostController');
const IsThere = require('../middlewares/IsThere');
const router = express.Router();


/* GET home page. */
router.get('/', IsThere, auth.getMainPage);

/* GET register page. */
router.get('/reg', auth.getRegPage);
/* POST register info. */
router.post('/reg', auth.PostRegInfo);

/* GET login page. */
router.get('/login', auth.getLoginPage);
/* POST login info. */
router.post('/login', auth.PostLoginInfo);

/* GET authMe variant. */
// router.get('/authme', checkAuth, auth.authMe);

/* POST logout */
router.post('/logout', auth.logout);


/*=====================
        posts
  =====================*/

/* POST post info. */
router.post('/post/create', IsThere, post.createPost);

/* POST views info. */
router.get('/post/:id', IsThere, post.openPost);

module.exports = router;
