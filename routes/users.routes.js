const express = require('express');
const { getSignup, getSigningin, postSignup, postSigningin } = require('../controllers/user.controllers');
const router = express.Router()

router.get('/signup',getSignup);
router.post('/signup',postSignup);

router.get('/signingin', getSigningin);
router.post('/signingin', postSigningin);

module.exports = router