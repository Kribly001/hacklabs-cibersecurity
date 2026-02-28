const path = require('path');
const express = require('express');
const session = require('express-session');
const { USERNAME, PASSWORD } = require('./src/config/credentials');

const app = express();
const PORT = process.env.PORT || 3000;

// View engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'src', 'views'));

// Parsers
app.use(express.urlencoded({ extended: true }));

// Static
app.use(express.static(path.join(__dirname, 'public')));

// Session
app.use(
  session({
    secret: 'hacklab-secret-key',
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, sameSite: 'lax' }
  })
);

// Middlewares
function requireAuth(req, res, next) {
  if (req.session && req.session.authenticated) return next();
  return res.redirect('/login');
}

// Routes
app.get('/', (req, res) => {
  res.redirect('/login');
});

app.get('/login', (req, res) => {
  const message = req.session.message;
  req.session.message = null;
  res.render('login', { message });
});

app.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (username === USERNAME && password === PASSWORD) {
    req.session.authenticated = true;
    req.session.username = username;
    return res.redirect('/flag');
  }
  req.session.message = 'Credenciales incorrectas. Sigue investigando la web 😉';
  res.redirect('/login');
});

app.get('/flag', requireAuth, (req, res) => {
  res.render('flag', { username: req.session.username });
});

app.get('/logout', (req, res) => {
  req.session.destroy(() => {
    res.redirect('/login');
  });
});

// Health
app.get('/healthz', (req, res) => res.json({ ok: true }));

// Start
app.listen(PORT, () => {
  console.log(`Hacklab escuchando en http://localhost:${PORT}`);
});
