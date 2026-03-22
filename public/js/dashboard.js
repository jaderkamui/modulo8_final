function getToken() {
  return localStorage.getItem('token');
}

async function apiFetch(url, method = 'GET', body = null) {
  const options = {
    method,
    headers: {
      'Authorization': `Bearer ${getToken()}`
    }
  };

  if (body) {
    options.headers['Content-Type'] = 'application/json';
    options.body = JSON.stringify(body);
  }

  const response = await fetch(url, options);

  if (response.status === 204) return null;

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'Error en la API');
  }

  return data;
}

const crearTableroForm = document.getElementById('crearTableroForm');

if (crearTableroForm) {
  crearTableroForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nombre = document.getElementById('nombreTablero').value;
    const descripcion = document.getElementById('descripcionTablero').value;

    try {
      await apiFetch('/api/tableros', 'POST', { nombre, descripcion });
      window.location.reload();
    } catch (error) {
      document.getElementById('tableroMessage').textContent = error.message;
    }
  });

  document.addEventListener('submit', async (e) => {
    if (e.target.classList.contains('crearListaForm')) {
      e.preventDefault();

      const tableroId = e.target.dataset.tableroId;
      const nombre = e.target.querySelector('input[name="nombre"]').value;

      try {
        await apiFetch(`/api/tableros/${tableroId}/listas`, 'POST', { nombre });
        window.location.reload();
      } catch (error) {
        alert(error.message);
      }
    }

    if (e.target.classList.contains('crearTarjetaForm')) {
      e.preventDefault();

      const listaId = e.target.dataset.listaId;
      const titulo = e.target.querySelector('input[name="titulo"]').value;
      const descripcion = e.target.querySelector('input[name="descripcion"]').value;

      try {
        await apiFetch(`/api/listas/${listaId}/tarjetas`, 'POST', {
          titulo,
          descripcion
        });
        window.location.reload();
      } catch (error) {
        alert(error.message);
      }
    }
  });

  document.addEventListener('click', async (e) => {
    if (e.target.classList.contains('eliminar-tablero')) {
      const id = e.target.dataset.id;
      if (confirm('¿Eliminar tablero?')) {
        try {
          await apiFetch(`/api/tableros/${id}`, 'DELETE');
          window.location.reload();
        } catch (error) {
          alert(error.message);
        }
      }
    }

    if (e.target.classList.contains('eliminar-lista')) {
      const id = e.target.dataset.id;
      if (confirm('¿Eliminar lista?')) {
        try {
          await apiFetch(`/api/listas/${id}`, 'DELETE');
          window.location.reload();
        } catch (error) {
          alert(error.message);
        }
      }
    }

    if (e.target.classList.contains('eliminar-tarjeta')) {
      const id = e.target.dataset.id;
      if (confirm('¿Eliminar tarjeta?')) {
        try {
          await apiFetch(`/api/tarjetas/${id}`, 'DELETE');
          window.location.reload();
        } catch (error) {
          alert(error.message);
        }
      }
    }

    if (e.target.classList.contains('editar-tablero')) {
      const id = e.target.dataset.id;
      const nombre = prompt('Nuevo nombre del tablero:', e.target.dataset.nombre);
      const descripcion = prompt('Nueva descripción:', e.target.dataset.descripcion);

      if (nombre) {
        try {
          await apiFetch(`/api/tableros/${id}`, 'PUT', { nombre, descripcion });
          window.location.reload();
        } catch (error) {
          alert(error.message);
        }
      }
    }

    if (e.target.classList.contains('editar-lista')) {
      const id = e.target.dataset.id;
      const nombre = prompt('Nuevo nombre de la lista:', e.target.dataset.nombre);

      if (nombre) {
        try {
          await apiFetch(`/api/listas/${id}`, 'PUT', { nombre });
          window.location.reload();
        } catch (error) {
          alert(error.message);
        }
      }
    }

    if (e.target.classList.contains('editar-tarjeta')) {
      const id = e.target.dataset.id;
      const titulo = prompt('Nuevo título:', e.target.dataset.titulo);
      const descripcion = prompt('Nueva descripción:', e.target.dataset.descripcion);
      const estado = prompt('Nuevo estado (pendiente, en progreso, completado):', e.target.dataset.estado);

      if (titulo) {
        try {
          await apiFetch(`/api/tarjetas/${id}`, 'PUT', { titulo, descripcion, estado });
          window.location.reload();
        } catch (error) {
          alert(error.message);
        }
      }
    }
  });
}