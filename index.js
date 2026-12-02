const express = require("express");
const cors = require("cors");
const app = express();  

// enable CORS for all requests
app.use(cors());

// make sure we can read JSON in the body of requests
app.use(express.json()); 


// all the routes
const artistsRouter = require('./routes/artists');
const goatsRouter = require('./routes/goats');
const rankingRouter = require('./routes/ranking');
const songsRouter = require('./routes/songs');
const votingRouter = require('./routes/voting');

app.use('/artists',artistsRouter);
app.use('/goats',goatsRouter);
app.use('/ranking',rankingRouter);
app.use('/songs',songsRouter);
app.use('/voting',votingRouter);

// if something goes wrong in a route, send a short error back
// instead of showing the full error (that can leak details about the database)
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Something went wrong" });
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log("...SERVER IS RUNNING on port " + port + "...");
});

