const express = require('express')
const dotenv = require('dotenv')

dotenv.config()

const app = express()
app.use(express.json())

// Intégration du module auth — c'est aussi simple que ça !
const auth = require('../index')
app.use('/api/auth', auth.router)

// Exemple de route protégée (nécessite un token valide)
app.get('/api/profile', auth.authenticate, (req, res) => {
  res.json({ message: `Bonjour ${req.user.email}`, user: req.user })
})

// Exemple de route réservée aux admins
app.get('/api/admin', auth.authenticate, auth.authorize('admin'), (req, res) => {
  res.json({ message: 'Bienvenue dans la zone admin' })
})

const PORT = process.env.PORT || 3001

app.listen(PORT, () => {
  console.log(`Example app running on http://localhost:${PORT}`)
})