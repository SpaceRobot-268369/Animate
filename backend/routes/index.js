var express = require('express');
var router = express.Router();
var db = require('./db');

// router.use(function(req, res, next) {
//   console.log('request to the index received');
//   next();
// });

/* GET home page. */
// router.get('/', function(req, res, next) {
//   res.render('index', { title: 'Express'});
// });





router.get('/', async (req, res, next) => {
try {
    // Run SHOW TABLES query
    const [rows] = await req.db.query('SHOW TABLES');
    console.log("===========test========")
    console.log(rows)

    var tables = []
    for (let row of rows) {
      tables.push(row.Tables_in_myappdb)
    }

    res.render('index', {
      condition: true,
      // tables: Object.values(rows)[0].Tables_in_myappdb
      tables: tables
    })
  } catch (err) {
    res.render('index', {
      condition: false,
    })
  }
});


module.exports = router;
