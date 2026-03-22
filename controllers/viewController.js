const { obtenerTablerosConDetalle } = require('../services/tableroService');

function renderHome(req, res) {
  res.render('home', {
    title: 'KanbanPro'
  });
}

function renderRegister(req, res) {
  res.render('register', {
    title: 'Registro'
  });
}

function renderLogin(req, res) {
  res.render('login', {
    title: 'Login'
  });
}

async function renderDashboard(req, res) {
  try {
    const tableros = await obtenerTablerosConDetalle(req.usuario.id);

    res.render('dashboard', {
      title: 'Dashboard',
      usuario: req.usuario,
      tableros: tableros.map(tablero => tablero.toJSON())
    });
  } catch (error) {
    res.status(500).send('Error al cargar el dashboard');
  }
}

function logout(req, res) {
  res.clearCookie('token');
  res.redirect('/login');
}

module.exports = {
  renderHome,
  renderRegister,
  renderLogin,
  renderDashboard,
  logout
};