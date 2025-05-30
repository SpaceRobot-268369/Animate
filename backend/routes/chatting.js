const express = require('express');
const router = express.Router();


router.get('/get_username', async (req, res) => {
    console.log(req.session)
    if (req.session.user === "guest"){
        res.status(200).json( {username: "guest"})
        return
    }
    else{
        res.status(200).json( {username: req.session.user.username} )
        return
    }
})


module.exports = router;