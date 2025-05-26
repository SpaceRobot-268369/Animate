// Description: Admin routes for managing users and posts
// !!!!! admin autenthication check has been defined in api.js, on post - '/auth/login' !!!!!!!
// there will handle the admin status check, in this file we will only handle the admin behavior routes


// Note: All admin operations must leave a log entry in the database, so that we can track who did what and when.


const express = require('express');
const router = express.Router();


router.use(function(req, res, next) {
    console.log('Admin request received');

    if (!req.session.user || !req.session.user.admin) {
        return res.status(403).json({ error: 'Access denied: You do not have admin privileges.' });
    }
    else {
        console.log("Admin access granted");
        next();
    }
})


router.get('/', async (req, res) => {
    res.json({ message: 'Welcome to the admin panel!' });
})


module.exports = router;