var express = require('express');
var router = express.Router();
const {dbConfig, checkAdminAccess} = require('./db');

// var db = require('./db');

// router.use(function(req, res, next) {
//   console.log('request to the index received');
//   next();
// });

/* GET home page. */
// router.get('/', function(req, res, next) {
//   res.render('index', { title: 'Express'});
// });





router.get('/', async (req, res) => {
  try {
      // Run SHOW TABLES query
      const [rows] = await req.db.query('SHOW TABLES');
      // console.log("===========test========")
      // console.log(rows)

      const [user_table_descriptions_db] = await req.db.query('SHOW COLUMNS FROM users;');
      // console.log(user_table_descriptions_db)

      var tables = []
      for (let row of rows) {
        tables.push(row.Tables_in_myappdb)
      }

      var user_table_descriptions = []
      var fields_names = ["Field", "Type", "Null", "Key", "Default", "Extra"]
      for (let user_table_description_db of user_table_descriptions_db) {
        user_table_descriptions.push([user_table_description_db.Field, user_table_description_db.Type, user_table_description_db.Null, user_table_description_db.Key, user_table_description_db.Default, user_table_description_db.Extra])
      }

      // const [user_data_sample_db] = await req.db.query('SELECT * FROM users LIMIT 10');
      const [user_data_sample_db] = await req.db.query('SELECT * FROM users');


      res.render('index', {
        condition: true,
        // tables: Object.values(rows)[0].Tables_in_myappdb
        tables: tables,
        user_descriptions: user_table_descriptions,
        fields_names: fields_names,
        users: user_data_sample_db,
        database_port: dbConfig.port,
        database_name: dbConfig.database,
      })
    } catch (err) {
      console.log(err)
      res.render('index', {
        condition: false,
      })
    }
  }
);



router.get('/admin/dashboard', checkAdminAccess, (req, res) => {
  res.send('Welcome to the admin panel!');
});


module.exports = router;
