const express = require('express');
const app = express();
const mysql = require('mysql');
const cors = require('cors');

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'empleados_crud'
});

// Conexión a la base de datos
db.connect((err) => {
  if (err) {
    console.error('Error conectando a la base de datos:', err);
    return;
  }
  console.log('Conectado a la base de datos MySQL');
});

// Registrar nuevo empleado
app.post('/create', (req, res) => {
  const { nombre, edad, pais, ocupacion, anios } = req.body;

  if (!nombre || !edad || !pais || !ocupacion || !anios) {
    return res.status(400).send('Todos los campos son requeridos');
  }

  const consulta = "INSERT INTO empleados (nombres, edad, pais, ocupacion, anios) VALUES (?, ?, ?, ?, ?)";
  db.query(consulta, [nombre, edad, pais, ocupacion, anios], (error, results) => {
    if (error) {
      console.error(error);
      return res.status(500).send('Error al registrar empleado');
    }
    res.status(201).send('Empleado registrado con éxito');
  });
});

// Obtener todos los empleados
app.get('/empleados', (req, res) => {
  db.query('SELECT * FROM empleados', (err, result) => {
    if (err) {
      console.error('Error al obtener empleados:', err);
      return res.status(500).send('Error al obtener empleados');
    }
    res.status(200).send(result);
  });
});

// Actualizar empleado
app.put('/update', (req, res) => {
  const { id, nombre, edad, pais, ocupacion, anios } = req.body;

  if (!id || !nombre || !edad || !pais || !ocupacion || !anios) {
    return res.status(400).send('Todos los campos son requeridos');
  }

  const consulta = "UPDATE empleados SET nombres=?, edad=?, pais=?, ocupacion=?, anios=? WHERE id=?";
  db.query(consulta, [nombre, edad, pais, ocupacion, anios, id], (error, results) => {
    if (error) {
      console.error(error);
      return res.status(500).send('Error al actualizar empleado');
    }
    if (results.affectedRows === 0) {
      return res.status(404).send('Empleado no encontrado');
    }
    res.status(200).send('Registro actualizado con éxito');
  });
});

// Eliminar empleado
app.delete('/delete/:id', (req, res) => {
  const id = req.params.id;

  if (!id) {
    return res.status(400).send('ID es requerido');
  }

  const consulta = "DELETE FROM empleados WHERE id=?";
  db.query(consulta, [id], (error, results) => {
    if (error) {
      console.error(error);
      return res.status(500).send('Error al eliminar empleado');
    }
    if (results.affectedRows === 0) {
      return res.status(404).send('Empleado no encontrado');
    }
    res.status(200).send('Empleado eliminado con éxito');
  });
});

// Manejo de errores 404
app.use((req, res) => {
  res.status(404).send('Ruta no encontrada');
});

// Iniciar servidor
app.listen(3001, () => {
  console.log('Servidor corriendo en el puerto 3001');
});
