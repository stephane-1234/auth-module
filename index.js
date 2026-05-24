const authRouter = require('./src/routes/auth')
const { authenticate, authorize } = require('./src/middleware/authenticate')

module.exports = {
  router: authRouter,
  authenticate,
  authorize
}