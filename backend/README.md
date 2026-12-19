# Vidus Quickstart Backend

Token server for the Vue frontend. It exposes `POST /getToken`, which takes `{ "username": "..." }` and returns a Vidus user token from `api.vidus.app`, and `GET /` as a health check.

## Configuration

Copy `.env.example` to `.env` and fill it in:

```
PORT=3030
VIDUS_APP_ID=your_vidus_project_app_id
VIDUS_APP_SECRET=your_vidus_project_secret_key
```

Optional: set `APP_ENV=local` to call a Vidus API running on your machine (`http://localhost:5000`) instead of the hosted one (`https://api.vidus.app`, the default). `VIDUS_API_PROTOCOL`, `VIDUS_API_HOST` and `VIDUS_API_PORT` override the address in either mode, for example `VIDUS_API_HOST=api` when both run in docker compose.

`.env` is excluded from the image by `.dockerignore`, so the secrets are passed in at run time and never baked into the image.

## Run with Docker

Run these commands from the `backend/` folder.

### Build the image

```bash
docker build -t vidus-backend .
```

### Run the container

```bash
docker run -d \
  --name vidus-backend \
  --init \
  --restart unless-stopped \
  --env-file .env \
  -p 3030:3030 \
  vidus-backend
```

| Option | Purpose |
|---|---|
| `-d` | Run in the background |
| `--name vidus-backend` | Name the container so the commands below can refer to it |
| `--init` | Let `docker stop` shut Node down immediately instead of force-killing it after 10 seconds |
| `--restart unless-stopped` | Restart on crash and when Docker starts after a reboot |
| `--env-file .env` | Pass `PORT`, `VIDUS_APP_ID` and `VIDUS_APP_SECRET` to the app |
| `-p 3030:3030` | Map host port to container port. Both sides must match `PORT` in `.env` |

If you change `PORT` in `.env`, change the `-p` mapping to match, for example `-p 4000:4000` for `PORT=4000`.

On Windows PowerShell, put the command on one line or replace the trailing `\` with a backtick `` ` ``.

### Check that it works

```bash
curl http://localhost:3030/
# {"status":"ok"}

curl -X POST http://localhost:3030/getToken \
  -H "Content-Type: application/json" \
  -d '{"username":"demo"}'
```

The frontend's `VUE_APP_API_BASE_URL` should point at this address, for example `http://localhost:3030`.

### Manage the container

```bash
docker logs -f vidus-backend    # follow logs
docker stop vidus-backend       # stop
docker start vidus-backend      # start again
docker rm -f vidus-backend      # remove (needed before re-running with a new image)
```

### Update after code changes

```bash
docker build -t vidus-backend .
docker rm -f vidus-backend
docker run -d --name vidus-backend --init --restart unless-stopped --env-file .env -p 3030:3030 vidus-backend
```

## Run without Docker

```bash
npm install
node .
```

## Notes

- `vidus-node` (1.1.0 or later) calls `https://api.vidus.app` by default, so the app secret is sent over HTTPS. The backend talks to the live Vidus service, whether it runs in Docker or locally.
- The container runs as the unprivileged `node` user. pm2 isn't used, because Docker handles running in the background, restarts and logs.
