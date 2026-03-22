const jwt = require('jsonwebtoken');

function verificarTokenAPI(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      error: 'Acceso denegado. Token requerido.'
    });
  }

  const token = authHeader.split(' ')[1];

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.usuario = payload;
    next();
  } catch (error) {
    return res.status(403).json({
      error: 'Token inválido o expirado.'
    });
  }
}

function verificarTokenVista(req, res, next) {
  const token = req.cookies.token;

  if (!token) {
    return res.redirect('/login');
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.usuario = payload;
    next();
  } catch (error) {
    res.clearCookie('token');
    return res.redirect('/login');
  }
}

module.exports = {
  verificarTokenAPI,
  verificarTokenVista
};