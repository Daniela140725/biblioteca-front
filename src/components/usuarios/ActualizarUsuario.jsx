import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

function ActualizarUsuario() {
  let { id } = useParams();
  let navegar = useNavigate();
  let [usuario, setUsuario] = useState({ nombre: '', correo: '', telefono: '', estado: 'activo' });

  useEffect(() => {
    fetch('http://localhost:3000/api/usuarios')
      .then(res => res.json())
      .then(data => {
        let item = (data.usuarios || data).find(usuario => usuario.id == id);
        if (item) setUsuario(item);
      });
  }, [id]);

  function cambiar(e) {
    setUsuario({ ...usuario, [e.target.name]: e.target.value });
  }

  function guardar(e) {
    e.preventDefault();
    fetch('http://localhost:3000/api/usuarios/' + id, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(usuario)
    })
      .then(res => res.json())
      .then(() => navegar('/usuarios'));
  }

  return (
    <main>
      <h2>Actualizar usuario</h2>
      <form onSubmit={guardar}>
        <input name="nombre" value={usuario.nombre || ''} onChange={cambiar} required />
        <input name="correo" type="email" value={usuario.correo || ''} onChange={cambiar} required />
        <input name="telefono" value={usuario.telefono || ''} onChange={cambiar} />
        <select name="estado" value={usuario.estado || 'activo'} onChange={cambiar}>
          <option value="activo">Activo</option>
          <option value="inactivo">Inactivo</option>
        </select>
        <button>Guardar</button>
        <button type="button" onClick={() => navegar('/usuarios')}>Cancelar</button>
      </form>
    </main>
  );
}

export default ActualizarUsuario;
