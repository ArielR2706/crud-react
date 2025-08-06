import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useEffect, useState } from 'react';
import Axios from "axios";

import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

const MySwal = withReactContent(Swal)

function App() {
  const[nombre, setNombre] = useState("");
  const[edad, setEdad] = useState("");
  const[pais, setPais] = useState("");
  const[ocupacion, setOcupacion] = useState("");
  const[anios, setAniosTrabajo] = useState("");
  const[empleadosList, setEmpleados] = useState([]);
  const[id, setID] = useState("");
  const[errors, setErrors] = useState({});
  const [editar, setEditar] = useState(false);

  // Función para validar el formulario
  const validateForm = () => {
    const newErrors = {};
    let isValid = true;

    if (!nombre.trim()) {
      newErrors.nombre = "El nombre es requerido";
      isValid = false;
    }
    if (!edad) {
      newErrors.edad = "La edad es requerida";
      isValid = false;
    }
    if (!pais.trim()) {
      newErrors.pais = "El país es requerido";
      isValid = false;
    }
    if (!ocupacion.trim()) {
      newErrors.ocupacion = "La ocupación es requerida";
      isValid = false;
    }
    if (!anios) {
      newErrors.anios = "Los años de trabajo son requeridos";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  // Función para cargar datos en el formulario para editar
  const editarE = (val) => {
    setEditar(true);
    setNombre(val.nombres);
    setEdad(val.edad);
    setPais(val.pais);
    setOcupacion(val.ocupacion);
    setAniosTrabajo(val.anios);
    setID(val.id);
  }

  // Función para cancelar edición
  const cancelarEdicion = () => {
    setEditar(false);
    setNombre("");
    setEdad("");
    setPais("");
    setOcupacion("");
    setAniosTrabajo("");
    setID("");
    setErrors({});
  }

  // Función para actualizar empleado
  const actualizarEmpleado = (event) => {
    event.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    Axios.put('http://localhost:3001/update', {
      id: id,
      nombre: nombre,
      edad: edad,
      pais: pais,
      ocupacion: ocupacion,
      anios: anios
    }).then((response) => {
      // alert("Empleado actualizado con éxito");
      Swal.fire({
        title: "Actualización Exitosa",
        icon: "success",
        draggable: true,
        timer: 2000
      });
      cancelarEdicion();
      getEmpleados(); // Actualizar la lista
    }).catch(error => {
      // alert("Error al actualizar empleado");
       Swal.fire({
        title: "No se pudo actualizar el empleado",
        icon: "error",
        draggable: true
      });
      console.error(error);
    });
  }

  // Funcion agregar registro
  const add = (event) => {
    event.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    Axios.post('http://localhost:3001/create', {
      nombre: nombre,
      edad: edad,
      pais: pais,
      ocupacion: ocupacion,
      anios: anios
    }).then((rest) => {
      // alert("Empleado registrado con éxito");
       Swal.fire({
        title: "Empleado registrado con exito",
        html: "<p> " + nombre + " ha sido registrado correctamente.</p>",
        icon: "success",
        draggable: true,
        timer: 2000
      });
      // Limpiar el formulario después del registro exitoso
      setNombre("");
      setEdad("");
      setPais("");
      setOcupacion("");
      setAniosTrabajo("");
      setErrors({});
      getEmpleados(); // Actualizar la lista después de agregar
    }).catch(error => {
      // alert("Error al registrar empleado");
       Swal.fire({
        title: "Error al registrar empleado",
        icon: "error",
        draggable: true,
        timer: 2000
      });
      console.error(error);
    });
  }

  //Funcion para listar empleados
  const getEmpleados = () => {
    Axios.get('http://localhost:3001/empleados').then((response) =>{
      setEmpleados(response.data);
    });
  }

// Función para eliminar empleado con SweetAlert
const eliminarEmpleado = (id) => {
  Swal.fire({
    title: "¿Estás seguro?",
    text: "¡No podrás revertir esta acción!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Sí, eliminar"
  }).then((result) => {
    if (result.isConfirmed) {
      Axios.delete(`http://localhost:3001/delete/${id}`)
        .then(() => {
          Swal.fire({
            title: "¡Eliminado!",
            text: "El empleado ha sido eliminado con éxito.",
            icon: "success"
          });
          getEmpleados(); // Actualizar la lista
        })
        .catch(error => {
          Swal.fire({
            title: "Error",
            text: "Ocurrió un error al eliminar el empleado.",
            icon: "error"
          });
          console.error(error);
        });
    }
  });
};

  return (
  <div className="App d-flex flex-column align-items-center justify-content-start min-vh-100 bg-light p-4">
    {/* Contenedor del formulario */}
    <div className="bg-white p-5 rounded-4 shadow w-100 mb-4" style={{ maxWidth: '800px' }}>
      <h2 className="fw-bold text-center mb-4" style={{ color: '#31B596' }}>
        {editar ? "Editar Empleado" : "Registro de Empleados"}
      </h2>

      <form>
        <div className="mb-3">
          <label className="form-label">Nombre completo:</label>
          <input 
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            type="text"
            className={`form-control ${errors.nombre ? 'is-invalid' : ''}`}
          />
          {errors.nombre && <div className="invalid-feedback">{errors.nombre}</div>}
        </div>

        <div className="mb-3">
          <label className="form-label">Edad:</label>
          <input 
            value={edad}
            onChange={(e) => setEdad(e.target.value)}
            type="number"
            className={`form-control ${errors.edad ? 'is-invalid' : ''}`}
          />
          {errors.edad && <div className="invalid-feedback">{errors.edad}</div>}
        </div>

        <div className="mb-3">
          <label className="form-label">País:</label>
          <input 
            value={pais}
            onChange={(e) => setPais(e.target.value)}
            type="text"
            className={`form-control ${errors.pais ? 'is-invalid' : ''}`}
          />
          {errors.pais && <div className="invalid-feedback">{errors.pais}</div>}
        </div>

        <div className="mb-3">
          <label className="form-label">Ocupación:</label>
          <input 
            value={ocupacion}
            onChange={(e) => setOcupacion(e.target.value)}
            type="text"
            className={`form-control ${errors.ocupacion ? 'is-invalid' : ''}`}
          />
          {errors.ocupacion && <div className="invalid-feedback">{errors.ocupacion}</div>}
        </div>

        <div className="mb-4">
          <label className="form-label">Años de trabajo:</label>
          <input 
            value={anios}
            onChange={(e) => setAniosTrabajo(e.target.value)}
            type="number"
            className={`form-control ${errors.anios ? 'is-invalid' : ''}`}
          />
          {errors.anios && <div className="invalid-feedback">{errors.anios}</div>}
        </div>

        <div className="d-flex justify-content-center gap-3">
          {editar ? (
            <>
              <button onClick={actualizarEmpleado} className="btn btn-success">Guardar Cambios</button>
              <button onClick={cancelarEdicion} className="btn btn-secondary">Cancelar</button>
            </>
          ) : (
            <button onClick={add} className="btn btn-primary" type="submit">Registrar</button>
          )}
        </div>
      </form>

      <div className="text-center mt-4">
        <button type="button" className="btn btn-outline-secondary" onClick={getEmpleados}>
          {empleadosList.length > 0 ? "Actualizar Lista" : "Listar Empleados"}
        </button>
      </div>
    </div>

    {/* Contenedor del listado */}
    {empleadosList.length > 0 && (
      <div className="bg-white p-4 rounded-4 shadow w-100" style={{ maxWidth: '1000px' }}>
        <h5 className="mb-3">Empleados Registrados:</h5>
        <div className="table-responsive">
          <table className="table table-success table-striped">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Edad</th>
                <th>País</th>
                <th>Ocupación</th>
                <th>Años</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {empleadosList.map((val, key) => (
                <tr key={key}>
                  <td>{val.id}</td>
                  <td>{val.nombres}</td>
                  <td>{val.edad}</td>
                  <td>{val.pais}</td>
                  <td>{val.ocupacion}</td>
                  <td>{val.anios}</td>
                  <td>
                    <div className="btn-group" role="group">
                      <button className="btn btn-info" onClick={() => editarE(val)}>Editar</button>
                      <button className="btn btn-danger" onClick={() => eliminarEmpleado(val.id)}>Eliminar</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    )}
  </div>
);


}

export default App;