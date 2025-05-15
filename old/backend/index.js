const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('AniMate backend (Express + MySQL) is running!');
});

app.get('/', (req, res) => {
  res.send('AniMate backend is alive!');
});

app.use((req, res, next) => {
  console.log(`[${req.method}] ${req.url}`);
  next();
});


app.use('/api/users', require('./routes/users'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
//ALTER USER 'root'@'localhost' IDENTIFIED BY 'animate123';//

