const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/', async (req, res, next) => {
  try {
    const result = await db.query('SELECT TOP 100 * FROM dbo.FeedData');
    res.json(result.recordset);
  } catch (err) {
    next(err);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const { name, value } = req.body;
    if (!name || value === undefined) {
      return res.status(400).json({ error: 'name and value are required' });
    }

    const result = await db.query(
      'INSERT INTO dbo.FeedData (Name, Value) OUTPUT INSERTED.* VALUES (@name, @value)',
      [
        { name: 'name', type: db.sql.VarChar(255), value: name },
        { name: 'value', type: db.sql.NVarChar(db.sql.MAX), value: value }
      ]
    );

    res.status(201).json(result.recordset[0]);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
