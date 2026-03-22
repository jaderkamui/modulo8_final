const registerForm = document.getElementById('registerForm');
const loginForm = document.getElementById('loginForm');

if (registerForm) {
  registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const message = document.getElementById('registerMessage');

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, email, password })
      });

      const data = await response.json();

      if (!response.ok) {
        message.textContent = data.error || 'Error en registro.';
        message.style.color = 'red';
        return;
      }

      message.textContent = 'Registro exitoso. Ahora inicia sesión.';
      message.style.color = 'green';
      registerForm.reset();

      setTimeout(() => {
        window.location.href = '/login';
      }, 1200);
    } catch (error) {
      message.textContent = 'No se pudo conectar con el servidor.';
      message.style.color = 'red';
    }
  });
}

if (loginForm) {
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const message = document.getElementById('loginMessage');

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (!response.ok) {
        message.textContent = data.error || 'Error en login.';
        message.style.color = 'red';
        return;
      }

      localStorage.setItem('token', data.token);
      document.cookie = `token=${data.token}; path=/`;

      message.textContent = 'Login exitoso.';
      message.style.color = 'green';

      setTimeout(() => {
        window.location.href = '/dashboard';
      }, 800);
    } catch (error) {
      message.textContent = 'No se pudo conectar con el servidor.';
      message.style.color = 'red';
    }
  });
}