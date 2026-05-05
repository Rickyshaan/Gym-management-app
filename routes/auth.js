const express = require('express');
const router = express.Router();
const db = require('../db/database');

router.post('/login', (req, res) => {
    const { username, password } = req.body;
    db.query('SELECT * FROM LOGIN WHERE USER_NAME = ? AND LOGIN_PASSWORD = ?', [username, password], (err, result) => {
        if (err || result.length === 0) {
            req.session.errorMessage = "Invalid username or password.";
            return res.redirect('/login.html');
        }
        req.session.user = result[0];
        return res.redirect('/dashboard.html');
    });
});

router.get('/logout', (req, res) => {
    req.session.destroy((err) => {
        res.redirect('/login.html');
    });
});

module.exports = router;