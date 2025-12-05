# Intégration Backend - Frontend

## Vue d'ensemble
Le backend Express.js est maintenant intégré au frontend Next.js avec:
- Services API centralisés
- Authentification avec JWT
- Gestion d'état avec Context API
- CORS configuré pour le développement local

## Structure ajoutée

### Frontend (`nuit-info/`)

#### Services (`services/`)
- `teamService.ts` - Gestion des appels API pour les équipes
- `authService.ts` - Gestion de l'authentification

#### Hooks (`hooks/`)
- `useTeams.ts` - Hook pour récupérer et gérer les équipes

#### Context (`context/`)
- `AuthContext.tsx` - Contexte global pour l'authentification

#### Configuration
- `.env.local` - Variables d'environnement du frontend

### Backend (`/`)

#### Modifications
- `index.js` - Ajout du CORS et alias `/api/team`
- `package.json` - Ajout de la dépendance `cors`

## Configuration

### Variables d'environnement

#### Backend (`.env`)
```
PORT=3001
MONGODB_URI=mongodb://localhost:27017/nuit-info
JWT_SECRET=your_jwt_secret_key_here_change_in_production
FRONTEND_URL=http://localhost:3000
NODE_ENV=development
```

#### Frontend (`nuit-info/.env.local`)
```
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

## Démarrage

### 1. Installer les dépendances du backend
```bash
npm install
```

### 2. Installer les dépendances du frontend
```bash
cd nuit-info
npm install
```

### 3. Démarrer MongoDB
```bash
# Via Docker
docker run -d -p 27017:27017 --name mongodb mongo
```

### 4. Démarrer le backend
```bash
npm run dev  # Mode développement avec nodemon
```
Le serveur s'exécutera sur `http://localhost:3001`

### 5. Démarrer le frontend (dans un autre terminal)
```bash
cd nuit-info
npm run dev
```
Le frontend s'exécutera sur `http://localhost:3000`

## Utilisation des services

### Récupérer les équipes
```typescript
import { useTeams } from '@/hooks/useTeams';

export default function MyComponent() {
  const { teams, loading, error } = useTeams();
  
  if (loading) return <div>Chargement...</div>;
  if (error) return <div>Erreur: {error}</div>;
  
  return <div>{teams.length} équipes</div>;
}
```

### Utiliser l'authentification
```typescript
import { useAuth } from '@/context/AuthContext';

export default function MyComponent() {
  const { isAuthenticated, login, logout } = useAuth();
  
  return (
    <div>
      {isAuthenticated ? (
        <button onClick={logout}>Déconnexion</button>
      ) : (
        <button onClick={() => login('user@example.com', 'password')}>
          Connexion
        </button>
      )}
    </div>
  );
}
```

## API Endpoints

### Équipes
- `GET /api/team` - Récupérer toutes les équipes
- `GET /api/team/:id` - Récupérer une équipe par ID
- `POST /api/team` - Créer une équipe
- `PUT /api/team/:id` - Mettre à jour une équipe

### Authentification
- `POST /api/auth/register` - S'inscrire
- `POST /api/auth/login` - Se connecter

## Résolution de problèmes

### Erreur de connexion au backend
- Vérifier que le backend est en cours d'exécution sur le port 3001
- Vérifier que `NEXT_PUBLIC_API_URL` pointe vers le bon endpoint

### Erreur CORS
- Vérifier que le backend a le CORS configuré correctement
- Vérifier que `FRONTEND_URL` dans `.env` du backend est correct

### MongoDB non connecté
- Vérifier que MongoDB est en cours d'exécution
- Vérifier que `MONGODB_URI` pointe vers la bonne instance

## Notes
- Les tokens JWT sont stockés dans `localStorage`
- Les données des équipes incluent automatiquement un rang et une médaille basée sur les points
- Le fallback à des données de test est utilisé si le backend n'est pas disponible
