const express = require('express');
const router = express.Router();

// we will use the prisma client to connect with the database
const { PrismaClient } = require('../generated/prisma');
const prisma = new PrismaClient();

// ------------
// Get all votes
// ------------
router.get('/', async (req, res) => {
  const votes = await prisma.votes.findMany();
  res.json(votes);
});

// ------------
// Post a vote
// ------------
router.post('/', async(req, res) => {

  // prisma function create
  const songId = Number(req.body.song_id);
  const points = Number(req.body.points);

  // only the real Eurosong points are allowed: 1 to 8, 10 and 12
  const allowedPoints = [1, 2, 3, 4, 5, 6, 7, 8, 10, 12];
  if (!Number.isInteger(songId) || songId < 1) {
    return res.status(400).json({ error: "song_id must be a positive number" });
  }
  if (!allowedPoints.includes(points)) {
    return res.status(400).json({ error: "points must be 1-8, 10 or 12" });
  }

  const newVote = await prisma.votes.create({
    data: {
      song_id: songId,
      points: points
    }
  })

  res.json(newVote);
})

module.exports = router;