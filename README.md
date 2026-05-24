# Auth Module

Module d'authentification JWT réutilisable pour n'importe quel projet Express.

## Technologies

- **Node.js** + **Express** — serveur HTTP
- **Prisma ORM** — accès base de données
- **MySQL** — base de données
- **bcrypt** — hashage des mots de passe
- **jsonwebtoken** — génération et vérification des tokens JWT

## Installation

```bash
git clone https://github.com/stephane-1234/auth-module.git
cd auth-module
npm install
```

Crée un fichier `.env` à partir de `.env.example` :

```env
DATABASE_URL="mysql://root:PASSWORD@localhost:3306/auth_module"
JWT_SECRET="your_secret_key"
JWT_EXPIRES_IN="7d"
```

Lance la migration :

```bash
npx prisma migrate dev
```

## Intégration dans un projet

```javascript
const auth = require('./auth-module')

// Monter les routes d'authentification
app.use('/api/auth', auth.router)

// Protéger une route
app.get('/api/profile', auth.authenticate, (req, res) => {
  res.json({ user: req.user })
})

// Restreindre aux admins
app.delete('/api/users/:id', auth.authenticate, auth.authorize('admin'), handler)
```

## Endpoints

| Méthode | Route              | Protection   | Description     |
|---------|--------------------|--------------|-----------------|
| POST    | /api/auth/register | Non          | Créer un compte |
| POST    | /api/auth/login    | Non          | Se connecter    |
| GET     | /api/auth/me       | Token requis | Profil connecté |

## Exemple de réponse login

```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "user": {
    "id": 1,
    "username": "john_doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

## Sécurité

- Mots de passe hashés avec bcrypt (10 rounds)
- Tokens JWT signés avec secret configurable
- Mots de passe jamais exposés dans les réponses
- Messages d'erreur volontairement vagues pour éviter l'énumération d'emails