# Configuration Ports

## Ports locaux

- **Backend (Express)**: `3001`
- **Frontend (Next.js)**: `3000`
- **MongoDB**: `27017`
- **Health Check**: `http://localhost:3001/api/health`

## Configuration Docker (si utilisé)

Si vous utilisez Docker Compose, les ports sont déjà mappés dans `docker-compose.yml`:

```yaml
services:
  backend:
    ports:
      - "3001:3001"
  
  frontend:
    ports:
      - "3000:3000"
  
  mongodb:
    ports:
      - "27017:27017"
```

## Vérifier que tout fonctionne

### Backend
```bash
curl http://localhost:3001/api/health
# Réponse attendue: {"message":"Server is running"}
```

### Frontend
```bash
# Accès sur: http://localhost:3000
```

### Récupérer les équipes
```bash
curl http://localhost:3001/api/team
```

## Résolution de problèmes

### Port déjà utilisé

Si le port 3001 est déjà utilisé:
```bash
# Changer le port dans .env
PORT=3002
```

Puis mettre à jour `.env.local` du frontend:
```
NEXT_PUBLIC_API_URL=http://localhost:3002/api
```
