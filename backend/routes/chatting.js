const express = require('express');
const router = express.Router();
const { socketMap } = require('../bin/www');


router.get('/get_socket_id', (req, res) => {
  // Let's find all socket IDs
  const allSocketIds = Array.from(socketMap.keys());
  console.log('Currently connected socket ids:', allSocketIds);

  // or if you want to find a socket by a specific ID
  const socketId = req.query.socketId;  // suppose you pass it as query param

  if (socketId && socketMap.has(socketId)) {
    res.status(200).json({ socket_id: socketId });
  } else {
    res.status(404).json({ error: 'Socket ID not found' });
  }
});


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