# Eurosong API

The backend for a small Eurosong voting app I made for the web development course at Thomas More. You can add artists and songs, vote for a song and see the live ranking. The Vue frontend talks to this API.

Built with Node.js, Express 5 and Prisma on a MySQL database.

## Endpoints

| Method | Path | What it does |
|---|---|---|
| GET | `/artists` | all artists |
| POST | `/artists` | add an artist `{ "name": "..." }` (skips duplicates) |
| PUT | `/artists/:id` | rename an artist |
| DELETE | `/artists/:id` | remove an artist |
| GET | `/songs` | all songs with their artist |
| POST | `/songs` | add a song `{ "name": "...", "artist_id": 1 }` |
| GET | `/voting` | all votes |
| POST | `/voting` | vote `{ "song_id": 1, "points": 12 }` |
| GET | `/ranking` | songs sorted by total points |

`/goats` is a small warm-up route from the first lesson. I left it in.

## Run it locally

You need Node.js and a local MySQL server.

```bash
npm install
cp .env.example .env        # then put your own database login in .env
npx prisma db push          # creates the tables
npx prisma generate
npm run dev                 # or: npm start
```

The API runs on http://localhost:3000.

## Security

- The database login lives in `.env`, which is in `.gitignore`. Only `.env.example` with placeholders is in the repo. An early version had a local test login committed. That login was only for a test database on my own laptop.
- The routes check their input before touching the database. Points can only be 1–8, 10 or 12, ids must be numbers, and names can't be empty.
- The ranking query uses Prisma's tagged `$queryRaw`, so values are sent as parameters and can't be used for SQL injection.
- Errors go back to the client as a short message. The full error only shows in the server log.

What I'd add next: a login so only admins can add or delete artists, rate limiting on votes, and one vote per voter.
