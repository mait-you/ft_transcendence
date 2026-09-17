## Devops

### Development with Docker

##### Create your local environment file:
```bash
cp .env.example .env
```

##### Start the development environment:
```bash
docker compose up
```

##### Available services:
**Frontend:**
http://localhost:5173

**Backend:**
http://localhost:3000

##### Stop the environment:
```bash
docker compose down
```

##### View services:
```bash
docker compose ps
```

##### View logs:
```
docker compose logs -f
```

##### Recreate the development database:
```
docker compose down -v
docker compose up
```

| Warning: `docker compose down -v` deletes local database data.