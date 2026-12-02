const express = require('express');
const router = express.Router();

// we will use the prisma client to connect with the database
const { PrismaClient } = require('../generated/prisma');
const prisma = new PrismaClient();

// ------------
// Get artist
// ------------
router.get('/', async (req, res) => {
  let artists = await prisma.artists.findMany();
  res.json(artists);
})

// ------------
// [POST ]Add artist
// Accept JSON { "name" : "dj name"}
// return succes
// ------------
router.post('/', async(req, res) => {
  const name = typeof req.body.name === "string" ? req.body.name.trim() : "";
  if (name === "" || name.length > 255) {
    return res.status(400).json({ error: "name is required (max 255 characters)" });
  }
  req.body.name = name;

  // Check if artist with a name is already in the database
  // similar as SELECT * FROM Artists WHERE name LIKE 'dj ghost'
  const checkArtist = await prisma.artists.findMany({
    where: {
      name: req.body.name
    }
  });

  // If multiple artists it means it is already existing and I don't want to create a new one 
  if (checkArtist.length > 0) {
    res.json(
      {
        "status": "Artist name already existing"
      }
    )
  } else {
      const newArtist = await prisma.artists.create({
        data: {
          name: req.body.name
        }
      });

      res.json(newArtist);
  }
})

// ------------
// Delete artist
// ------------
router.delete('/:id', async(req, res) => {
  const deletedArtistId = parseInt(req.params.id);
  if (isNaN(deletedArtistId)) {
    return res.status(400).json({ error: "id must be a number" });
  }

  const deleteArtist = await prisma.artists.delete({
    where: {
      artist_id: parseInt(deletedArtistId)
    }
  });

  res.json(deleteArtist);
})

// ------------
// Update artist
// ------------
router.put('/:id', async(req, res) => {
  const updatedArtistId = parseInt(req.params.id);
  const updatedName = typeof req.body.name === "string" ? req.body.name.trim() : "";
  if (isNaN(updatedArtistId) || updatedName === "") {
    return res.status(400).json({ error: "a number id and a name are needed" });
  }

  const updatedArtist = await prisma.artists.update({
    where: {
      artist_id: parseInt(updatedArtistId)
    },
    data: {
      name: updatedName
    }
  })

  res.json(updatedArtist);
})

module.exports = router;