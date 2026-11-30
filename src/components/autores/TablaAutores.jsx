import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function TablaAutores() {
  let navegar = useNavigate();
  let [autores, setAutores] = useState([]);
  let [nombre, setNombre] = useState('');
  let [nacionalidad, setNacionalidad] = useState('');
  let [fecha, setFecha] = useState('');

  function consultar() {
    fetch('http://localhost:3000/api/autores')
      .then(res => res.json())
      .then(data => setAutores(data.autores || data));
  }

  useEffect(() => {
    consultar();
  }, []);

  function guardar(e) {
    e.preventDefault();
    fetch('http://localhost:3000/api/autores', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nombre, nacionalidad, fecha_nacimiento: fecha })
    })
      .then(res => res.json())
      .then(() => {
        setNombre('');
        setNacionalidad('');
        setFecha('');
        consultar();
      });
  }

  function eliminar(id) {
    fetch('http://localhost:3000/api/autores/' + id, { method: 'DELETE' })
      .then(res => res.json())
      .then(() => consultar());
  }

  return (
    <main>
      <h2>Autores</h2>
      <form onSubmit={guardar}>
        <input placeholder="Nombre" value={nombre} onChange={e => setNombre(e.target.value)} required />
        <input placeholder="Nacionalidad" value={nacionalidad} onChange={e => setNacionalidad(e.target.value)} />
        <input type="date" value={fecha} onChange={e => setFecha(e.target.value)} />
        <button>Guardar</button>
      </form>
      <table>
        <thead><tr><th>ID</th><th>Nombre</th><th>Nacionalidad</th><th>Fecha de nacimiento</th><th>Acciones</th></tr></thead>
        <tbody>
          {autores.map(autor => (
            <tr key={autor.id}>
              <td>{autor.id}</td><td>{autor.nombre}</td><td>{autor.nacionalidad}</td><td>{autor.fecha_nacimiento}</td>
              <td>
                <button onClick={() => navegar('/actualizarAutor/' + autor.id)}>Editar</button>
                <button onClick={() => eliminar(autor.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}

export default TablaAutores;
