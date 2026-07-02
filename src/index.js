const express = require('express')
const passport = require('passport')
const LocalStrategy = require('passport-local').Strategy
const session = require('express-session')

const app = express()

passport.use(new LocalStrategy(
  (username, password, done) => {
    // placeholder: validate against local DB
    if (username === 'admin' && password === 'admin') {
      return done(null, { id: 1, username })
    }
    return done(null, false)
  }
))

passport.serializeUser((user, done) => done(null, user.id))
passport.deserializeUser((id, done) => done(null, { id, username: 'admin' }))

app.use(express.json())
app.use(session({ secret: 'local-secret', resave: false, saveUninitialized: false }))
app.use(passport.initialize())
app.use(passport.session())

app.get('/health', (req, res) => res.json({ status: 'ok' }))

app.post('/login', passport.authenticate('local'), (req, res) => {
  res.json({ user: req.user })
})

app.listen(4000, () => console.log('Identity service listening on :4000'))
