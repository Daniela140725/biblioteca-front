import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

function ActualizarCategoria() {
  let { id } = useParams();
  let navegar = useNavigate();
  let [nombre, setNombre] = useState('');
  let [descripcion, setDescripcion] = useState('');

  useEffect(() => {
    fetch('http://localhost:3000/api/categorias')
      .then(res => res.json())
      .then(data => {
        let categoria = (data.categorias || data).find(item => item.id == id);
        if (categoria) {
          setNombre(categoria.nombre);
          setDescripcion(categoria.descripcion);
        }
      });
  }, [id]);

  function guardar(e) {
    e.preventDefault();
    fetch('http://localhost:3000/api/categorias/' + id, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nombre, descripcion })
    })
      .then(res => res.json())
      .then(() => navegar('/categorias'));
  }

  return (
    <main>
      <h2>Actualizar categoría</h2>
      <form onSubmit={guardar}>
        <input value={nombre} onChange={e => setNombre(e.target.value)} required />
        <input value={descripcion} onChange={e => setDescripcion(e.target.value)} />
        <button>Guardar</button>
        <button type="button" onClick={() => navegar('/categorias')}>Cancelar</button>
      </form>
    </main>
  );
}

export default ActualizarCategoria;
