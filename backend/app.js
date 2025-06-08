var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
const passport = require('passport');
var cors = require('cors');
var session = require('express-session');
require('./auth/passport');
var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var apiRouter = require('./routes/api');
const {db, dbConfig} = require('./routes/db');
var adminRouter = require('./routes/admin');
var chattingRouter = require('./routes/chatting')

var app = express();

// const http = require('http');
// const { Server } = require('socket.io');
// const server = http.createServer(app);
// const io = new Server(server);



app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, './views'));



app.use(cors({
  origin: 'http://localhost:5173',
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
app.get('/api/comments/:noteId', async (req, res) => {
  const { noteId } = req.params;
  const sql = `
    SELECT
      c.comment_id,
      c.comment_text,
      c.user_id,
      u.username,
      c.note_id,
      c.parent_id,
      c.isSuspended
    FROM Comments c
    JOIN Users u ON c.user_id = u.user_id
    WHERE c.note_id = ?
    ORDER BY c.created_at ASC
  `;
  try {
    const [rows] = await db.execute(sql, [noteId]);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch comments' });
  }
});
app.get('/api/current_user', async (req, res) => {
  const userId = req.headers['x-user-id'];

  if (!userId) {
    return res.status(401).json({ error: 'Missing user ID' });
  }

  try {
    const [rows] = await db.execute(`
      SELECT user_id, username, avatar
      FROM Users
      WHERE user_id = ?
      LIMIT 1
    `, [userId]);

    if (rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(rows[0]);
  } catch (err) {
    console.error('Error fetching current user:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

/* app.get('/api/current_user', async (req, res) => {
  try {
    // ✅ 假設已登入者的 user_id 存在 session 中（你可以根據實作方式調整）
    const userId = req.session?.user_id

    if (!userId) {
      return res.status(401).json({ error: 'Not logged in' })
    }

    const [rows] = await db.execute(`
      SELECT user_id, username, avatar
      FROM Users
      WHERE user_id = ?
      LIMIT 1
    `, [userId])

    if (rows.length === 0) {
      return res.status(404).json({ error: 'User not found' })
    }

    res.json(rows[0])
  } catch (err) {
    console.error('Error fetching current user:', err)
    res.status(500).json({ error: 'Internal server error' })
  }
})
 */


// session setup
app.use(session({
  secret: 'asdhfniuwena123y',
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


// must keep this one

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
app.use('/api', apiRouter);
app.use('/uploads', express.static(path.join(__dirname, 'public/uploads')));
app.use('/admin', adminRouter);
app.use('/chatting', chattingRouter);

app.use(express.static(path.join(__dirname, 'public')));


module.exports = app;