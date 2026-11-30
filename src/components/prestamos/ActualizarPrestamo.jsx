import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

function ActualizarPrestamo() {
  let { id } = useParams();
  let navegar = useNavigate();
  let [usuarios, setUsuarios] = useState([]);
  let [libros, setLibros] = useState([]);
  let [prestamo, setPrestamo] = useState({
    usuario_id: '', libro_id: '', fecha_prestamo: '', fecha_devolucion: '', estado: 'activo'
  });

  useEffect(() => {
    fetch('http://localhost:3000/api/usuarios').then(res => res.json()).then(data => setUsuarios(data.usuarios || data));
    fetch('http://localhost:3000/api/libros').then(res => res.json()).then(data => setLibros(data.libros || data));
    fetch('http://localhost:3000/api/prestamos')
      .then(res => res.json())
      .then(data => {
        let item = (data.prestamos || data).find(prestamo => prestamo.id == id);
        if (item) {
          item.fecha_prestamo = item.fecha_prestamo ? item.fecha_prestamo.slice(0, 10) : '';
          item.fecha_devolucion = item.fecha_devolucion ? item.fecha_devolucion.slice(0, 10) : '';
          setPrestamo(item);
        }
      });
  }, [id]);

  function cambiar(e) {
    setPrestamo({ ...prestamo, [e.target.name]: e.target.value });
  }

  function guardar(e) {
    e.preventDefault();
    fetch('http://localhost:3000/api/prestamos/' + id, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(prestamo)
    })
      .then(res => res.json())
      .then(() => navegar('/prestamos'));
  }

  return (
    <main>
      <h2>Actualizar préstamo</h2>
      <form onSubmit={guardar}>
        <select name="usuario_id" value={prestamo.usuario_id || ''} onChange={cambiar} required>
          <option value="">Seleccionar usuario</option>
          {usuarios.map(usuario => <option key={usuario.id} value={usuario.id}>{usuario.nombre}</option>)}
        </select>
        <select name="libro_id" value={prestamo.libro_id || ''} onChange={cambiar} required>
          <option value="">Seleccionar libro</option>
          {libros.map(libro => <option key={libro.id} value={libro.id}>{libro.titulo}</option>)}
        </select>
        <input name="fecha_prestamo" type="date" value={prestamo.fecha_prestamo || ''} onChange={cambiar} required />
        <input name="fecha_devolucion" type="date" value={prestamo.fecha_devolucion || ''} onChange={cambiar} />
        <select name="estado" value={prestamo.estado || 'activo'} onChange={cambiar}>
          <option value="activo">Activo</option>
          <option value="devuelto">Devuelto</option>
        </select>
        <button>Guardar</button>
        <button type="button" onClick={() => navegar('/prestamos')}>Cancelar</button>
      </form>
    </main>
  );
}

export default ActualizarPrestamo;
