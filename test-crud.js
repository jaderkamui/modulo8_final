const { sequelize, Usuario, Tablero, Lista, Tarjeta } = require('./models/index');

async function testCRUD() {
  try {
    const usuario = await Usuario.create({ nombre: 'Test User', email: 'test123@example.com' });
    const tablero = await usuario.createTablero({ nombre: 'Tablero Test' });
    const lista = await tablero.createLista({ titulo: 'Lista Test' });
    const tarjeta = await lista.createTarjeta({ titulo: 'Tarjeta Test' });

    console.log('[CREATE] Tarjeta creada:', tarjeta.toJSON());

    const tableroConTodo = await Tablero.findByPk(tablero.id, {
      include: [{ model: Lista, include: [Tarjeta] }],
    });
    console.log('[READ] Tablero con todo:');
    console.log(JSON.stringify(tableroConTodo.toJSON(), null, 2));

    await tarjeta.update({ titulo: 'Tarjeta Actualizada' });
    console.log('[UPDATE] OK');

    await tarjeta.destroy();
    console.log('[DELETE] OK');

  } catch (err) {
    console.error('Error en test-crud:', err);
  } finally {
    await sequelize.close();
  }
}

testCRUD();