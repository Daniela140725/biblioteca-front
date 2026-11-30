import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

function ActualizarAutor() {
  let { id } = useParams();
  let navegar = useNavigate();
  let [nombre, setNombre] = useState('');
  let [nacionalidad, setNacionalidad] = useState('');
  let [fecha, setFecha] = useState('');

  useEffect(() => {
    fetch('http://localhost:3000/api/autores')
      .then(res => res.json())
      .then(data => {
        let autor = (data.autores || data).find(item => item.id == id);
        if (autor) {
          setNombre(autor.nombre);
          setNacionalidad(autor.nacionalidad);
          setFecha(autor.fecha_nacimiento ? autor.fecha_nacimiento.slice(0, 10) : '');
        }
      });
  }, [id]);

  function guardar(e) {
    e.preventDefault();
    fetch('http://localhost:3000/api/autores/' + id, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nombre, nacionalidad, fecha_nacimiento: fecha })
    })
      .then(res => res.json())
      .then(() => navegar('/autores'));
  }

  return (
    <main>
      <h2>Actualizar autor</h2>
      <form onSubmit={guardar}>
        <input value={nombre} onChange={e => setNombre(e.target.value)} required />
        <input value={nacionalidad} onChange={e => setNacionalidad(e.target.value)} />
        <input type="date" value={fecha} onChange={e => setFecha(e.target.value)} />
        <button>Guardar</button>
        <button type="button" onClick={() => navegar('/autores')}>Cancelar</button>
      </form>
    </main>
  );
}

export default ActualizarAutor;
