var express = require('express');
var router = express.Router();





/* GET users listing. */
router.get('/', function(req, res, next) {
  res.send('respond with a resource');
});

router.get('/anime/id/:id', async (req, res) => {
  const user_id = req.params.id;
})




module.exports = router;
