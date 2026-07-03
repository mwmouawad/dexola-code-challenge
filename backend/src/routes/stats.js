const express = require('express');
const fs = require('fs');
const fsPromises = require('fs').promises;
const path = require('path');
const router = express.Router();
const DATA_PATH = path.join(__dirname, '../../../data/items.json');

let cachedStats = null;

async function computeStats() {
  const raw = await fsPromises.readFile(DATA_PATH, 'utf-8');
  const items = JSON.parse(raw);
  return {
    total: items.length,
    averagePrice: items.reduce((acc, cur) => acc + cur.price, 0) / items.length,
  };
}

fs.watch(DATA_PATH, () => {
  cachedStats = null;
});

// GET /api/stats
router.get('/', async (req, res, next) => {
  try {
    if (!cachedStats) {
      console.log('[stats] cache MISS — recomputing');
      cachedStats = await computeStats();
    } else {
      console.log('[stats] cache HIT');
    }
    res.json(cachedStats);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
