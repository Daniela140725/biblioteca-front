import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function TablaPrestamos() {
  let navegar = useNavigate();
  let [prestamos, setPrestamos] = useState([]);
  let [usuarios, setUsuarios] = useState([]);
  let [libros, setLibros] = useState([]);
  let [prestamo, setPrestamo] = useState({
    usuario_id: '', libro_id: '', fecha_prestamo: '', fecha_devolucion: '', estado: 'activo'
  });

  function consultar() {
    fetch('http://localhost:3000/api/prestamos').then(res => res.json()).then(data => setPrestamos(data.prestamos || data));
    fetch('http://localhost:3000/api/usuarios').then(res => res.json()).then(data => setUsuarios(data.usuarios || data));
    fetch('http://localhost:3000/api/libros').then(res => res.json()).then(data => setLibros(data.libros || data));
  }

  useEffect(() => {
    consultar();
  }, []);

  function cambiar(e) {
    setPrestamo({ ...prestamo, [e.target.name]: e.target.value });
  }

  function guardar(e) {
    e.preventDefault();
    fetch('http://localhost:3000/api/prestamos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(prestamo)
    })
      .then(res => res.json())
      .then(() => {
        setPrestamo({ usuario_id: '', libro_id: '', fecha_prestamo: '', fecha_devolucion: '', estado: 'activo' });
        consultar();
      });
  }

  function eliminar(id) {
    fetch('http://localhost:3000/api/prestamos/' + id, { method: 'DELETE' })
      .then(res => res.json())
      .then(() => consultar());
  }

  return (
    <main>
      <h2>Préstamos</h2>
      <form onSubmit={guardar}>
        <select name="usuario_id" value={prestamo.usuario_id} onChange={cambiar} required>
          <option value="">Seleccionar usuario</option>
          {usuarios.map(usuario => <option key={usuario.id} value={usuario.id}>{usuario.nombre}</option>)}
        </select>
        <select name="libro_id" value={prestamo.libro_id} onChange={cambiar} required>
          <option value="">Seleccionar libro</option>
          {libros.map(libro => <option key={libro.id} value={libro.id}>{libro.titulo}</option>)}
        </select>
        <input name="fecha_prestamo" type="date" value={prestamo.fecha_prestamo} onChange={cambiar} required />
        <input name="fecha_devolucion" type="date" value={prestamo.fecha_devolucion} onChange={cambiar} />
        <select name="estado" value={prestamo.estado} onChange={cambiar}>
          <option value="activo">Activo</option>
          <option value="devuelto">Devuelto</option>
        </select>
        <button>Guardar</button>
      </form>
      <table>
        <thead><tr><th>ID</th><th>Usuario</th><th>Libro</th><th>Préstamo</th><th>Devolución</th><th>Estado</th><th>Acciones</th></tr></thead>
        <tbody>
          {prestamos.map(item => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{usuarios.find(usuario => usuario.id == item.usuario_id)?.nombre || item.usuario_id}</td>
              <td>{libros.find(libro => libro.id == item.libro_id)?.titulo || item.libro_id}</td>
              <td>{item.fecha_prestamo}</td><td>{item.fecha_devolucion}</td><td>{item.estado}</td>
              <td>
                <button onClick={() => navegar('/actualizarPrestamo/' + item.id)}>Editar</button>
                <button onClick={() => eliminar(item.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}

export default TablaPrestamos;
