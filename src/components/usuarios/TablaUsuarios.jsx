import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function TablaUsuarios() {
  let navegar = useNavigate();
  let [usuarios, setUsuarios] = useState([]);
  let [usuario, setUsuario] = useState({ nombre: '', correo: '', telefono: '', estado: 'activo' });

  function consultar() {
    fetch('http://localhost:3000/api/usuarios')
      .then(res => res.json())
      .then(data => setUsuarios(data.usuarios || data));
  }

  useEffect(() => {
    consultar();
  }, []);

  function cambiar(e) {
    setUsuario({ ...usuario, [e.target.name]: e.target.value });
  }

  function guardar(e) {
    e.preventDefault();
    fetch('http://localhost:3000/api/usuarios', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(usuario)
    })
      .then(res => res.json())
      .then(() => {
        setUsuario({ nombre: '', correo: '', telefono: '', estado: 'activo' });
        consultar();
      });
  }

  function eliminar(id) {
    fetch('http://localhost:3000/api/usuarios/' + id, { method: 'DELETE' })
      .then(res => res.json())
      .then(() => consultar());
  }

  return (
    <main>
      <h2>Usuarios</h2>
      <form onSubmit={guardar}>
        <input name="nombre" placeholder="Nombre" value={usuario.nombre} onChange={cambiar} required />
        <input name="correo" type="email" placeholder="Correo" value={usuario.correo} onChange={cambiar} required />
        <input name="telefono" placeholder="Teléfono" value={usuario.telefono} onChange={cambiar} />
        <select name="estado" value={usuario.estado} onChange={cambiar}>
          <option value="activo">Activo</option>
          <option value="inactivo">Inactivo</option>
        </select>
        <button>Guardar</button>
      </form>
      <table>
        <thead><tr><th>ID</th><th>Nombre</th><th>Correo</th><th>Teléfono</th><th>Estado</th><th>Acciones</th></tr></thead>
        <tbody>
          {usuarios.map(item => (
            <tr key={item.id}>
              <td>{item.id}</td><td>{item.nombre}</td><td>{item.correo}</td><td>{item.telefono}</td><td>{item.estado}</td>
              <td>
                <button onClick={() => navegar('/actualizarUsuario/' + item.id)}>Editar</button>
                <button onClick={() => eliminar(item.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}

export default TablaUsuarios;
