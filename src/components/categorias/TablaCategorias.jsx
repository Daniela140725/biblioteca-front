import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function TablaCategorias() {
  let navegar = useNavigate();
  let [categorias, setCategorias] = useState([]);
  let [nombre, setNombre] = useState('');
  let [descripcion, setDescripcion] = useState('');

  function consultar() {
    fetch('http://localhost:3000/api/categorias')
      .then(res => res.json())
      .then(data => setCategorias(data.categorias || data));
  }

  useEffect(() => {
    consultar();
  }, []);

  function guardar(e) {
    e.preventDefault();
    fetch('http://localhost:3000/api/categorias', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nombre, descripcion })
    })
      .then(res => res.json())
      .then(() => {
        setNombre('');
        setDescripcion('');
        consultar();
      });
  }

  function eliminar(id) {
    fetch('http://localhost:3000/api/categorias/' + id, { method: 'DELETE' })
      .then(res => res.json())
      .then(() => consultar());
  }

  return (
    <main>
      <h2>Categorías</h2>
      <form onSubmit={guardar}>
        <input placeholder="Nombre" value={nombre} onChange={e => setNombre(e.target.value)} required />
        <input placeholder="Descripción" value={descripcion} onChange={e => setDescripcion(e.target.value)} />
        <button>Guardar</button>
      </form>
      <table>
        <thead><tr><th>ID</th><th>Nombre</th><th>Descripción</th><th>Acciones</th></tr></thead>
        <tbody>
          {categorias.map(categoria => (
            <tr key={categoria.id}>
              <td>{categoria.id}</td><td>{categoria.nombre}</td><td>{categoria.descripcion}</td>
              <td>
                <button onClick={() => navegar('/actualizarCategoria/' + categoria.id)}>Editar</button>
                <button onClick={() => eliminar(categoria.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}

export default TablaCategorias;
