require('dotenv').config();
const bcrypt = require('bcryptjs');
const { sequelize, Usuario, Tablero, Lista, Tarjeta } = require('./models');

async function seed() {
  try {
    await sequelize.authenticate();
    console.log('✅ Conexión exitosa');

    await sequelize.sync({ force: true });
    console.log('✅ Tablas recreadas');

    const passwordHash = await bcrypt.hash('123456', 10);

    const usuario = await Usuario.create({
      nombre: 'Jader Muñoz',
      email: 'jader@email.com',
      password: passwordHash
    });

    const tablero1 = await Tablero.create({
      nombre: 'Sprint 3',
      descripcion: 'API REST y JWT',
      usuarioId: usuario.id
    });

    const tablero2 = await Tablero.create({
      nombre: 'Backlog Personal',
      descripcion: 'Tareas pendientes',
      usuarioId: usuario.id
    });

    const lista1 = await Lista.create({
      nombre: 'Pendiente',
      posicion: 1,
      tableroId: tablero1.id
    });

    const lista2 = await Lista.create({
      nombre: 'En progreso',
      posicion: 2,
      tableroId: tablero1.id
    });

    const lista3 = await Lista.create({
      nombre: 'Completado',
      posicion: 3,
      tableroId: tablero2.id
    });

    await Tarjeta.bulkCreate([
      {
        titulo: 'Implementar login',
        descripcion: 'Crear endpoint con JWT',
        estado: 'en progreso',
        posicion: 1,
        listaId: lista1.id
      },
      {
        titulo: 'Proteger rutas',
        descripcion: 'Aplicar middleware auth',
        estado: 'pendiente',
        posicion: 2,
        listaId: lista1.id
      },
      {
        titulo: 'Conectar dashboard',
        descripcion: 'Renderizar datos reales',
        estado: 'pendiente',
        posicion: 1,
        listaId: lista2.id
      },
      {
        titulo: 'Preparar README',
        descripcion: 'Documentar endpoints',
        estado: 'pendiente',
        posicion: 1,
        listaId: lista3.id
      }
    ]);

    console.log('✅ Seed completado');
    console.log('Usuario de prueba: jader@email.com / 123456');
  } catch (error) {
    console.error('❌ Error en seed:', error.message);
  } finally {
    await sequelize.close();
  }
}

seed();