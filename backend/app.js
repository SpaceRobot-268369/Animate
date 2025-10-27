var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var cors = require('cors');
var session = require('express-session');

const passport = require('passport'); // ✅ real passport middleware
require('./routes/passport-config');  // ✅ your custom passport config
require('dotenv').config();

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
const profileRouter = require('./routes/my');
var apiRouter = require('./routes/api');
var commentsRouter = require('./routes/comments');
const {db, dbConfig} = require('./routes/db');
var adminRouter = require('./routes/admin');
var chattingRouter = require('./routes/chatting');
var mfaRouter = require('./routes/mfa');
const leaderboardRouter = require('./routes/leaderboard');

var app = express();

// const http = require('http');
// const { Server } = require('socket.io');
// const server = http.createServer(app);
// const io = new Server(server);



app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, './views'));



const allowedOrigins = (process.env.CORS_ORIGIN || "").split(",").map(o => o.trim());

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true
}));

app.use(cookieParser());

// database setup
app.use((req, res, next) => {
    req.db = db;
    // console.log(dbConfig.port)
    next();
  });

// check if the database connection is successful
var count = 0;
app.use('/', async (req, res, next) => {
  if (count === 0) {
      try {
        // Run SHOW TABLES query
        const [rows] = await req.db.query('SHOW TABLES');
        // Extract table names
        // const tables = rows.map(row => Object.values(row)[0]);
        // res.json({ success: true, tables });
        console.log('successfully connected to the database');
      } catch (err) {
        console.error('Database error:', err);
        res.status(500).json({ success: false, message: 'Database error' });
        console.log('if u see this message on the local machine, please check if the SSH tunnel for the database is running');
      }
      count = count + 1;
  }
  next()
});



// session setup
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    maxAge: 1000 * 60 * 60, // 1 hour
    sameSite: 'lax', // important for local development
    secure: false // set to true if using HTTPS
  }
}));
app.use(passport.initialize());
app.use(passport.session());


 app.use(function(req, res, next) {
   if (req.session.user) {
     // console.log('User is logged in:', req.session.user);
   }
   else {
     req.session.user = "guest";
     // console.log('User is not logged in, login as guest');
   }
   next();
 })




app.use('/auth', require('./routes/auth'));

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/api/mfa', mfaRouter);
app.use('/api/my', profileRouter);
app.use('/api/comments', commentsRouter);
app.use('/api', apiRouter);
app.use('/uploads', express.static(path.join(__dirname, 'public/uploads')));
app.use('/admin', adminRouter);
app.use('/chatting', chattingRouter);
app.use('/leaderboard', leaderboardRouter);



app.use(express.static(path.join(__dirname, 'public')));


module.exports = app;