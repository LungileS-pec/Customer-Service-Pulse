const express = require('express');
const dotenv = require('dotenv');
const feedsRouter = require('./routes/feeds');

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', environment: process.env.NODE_ENV || 'development' });
});
app.use('/api/feeds', feedsRouter);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(port, () => {
  console.log(`API running on http://localhost:${port}`);
});
