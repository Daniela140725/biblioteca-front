import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

function ActualizarLibro() {
  let { id } = useParams();
  let navegar = useNavigate();
  let [autores, setAutores] = useState([]);
  let [categorias, setCategorias] = useState([]);
  let [libro, setLibro] = useState({
    titulo: '', isbn: '', anio_publicacion: '', cantidad: '', autor_id: '', categoria_id: ''
  });

  useEffect(() => {
    fetch('http://localhost:3000/api/autores').then(res => res.json()).then(data => setAutores(data.autores || data));
    fetch('http://localhost:3000/api/categorias').then(res => res.json()).then(data => setCategorias(data.categorias || data));
    fetch('http://localhost:3000/api/libros')
      .then(res => res.json())
      .then(data => {
        let item = (data.libros || data).find(libro => libro.id == id);
        if (item) setLibro(item);
      });
  }, [id]);

  function cambiar(e) {
    setLibro({ ...libro, [e.target.name]: e.target.value });
  }

  function guardar(e) {
    e.preventDefault();
    fetch('http://localhost:3000/api/libros/' + id, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(libro)
    })
      .then(res => res.json())
      .then(() => navegar('/libros'));
  }

  return (
    <main>
      <h2>Actualizar libro</h2>
      <form onSubmit={guardar}>
        <input name="titulo" value={libro.titulo || ''} onChange={cambiar} required />
        <input name="isbn" value={libro.isbn || ''} onChange={cambiar} />
        <input name="anio_publicacion" type="number" value={libro.anio_publicacion || ''} onChange={cambiar} />
        <input name="cantidad" type="number" value={libro.cantidad || ''} onChange={cambiar} />
        <select name="autor_id" value={libro.autor_id || ''} onChange={cambiar} required>
          <option value="">Seleccionar autor</option>
          {autores.map(autor => <option key={autor.id} value={autor.id}>{autor.nombre}</option>)}
        </select>
        <select name="categoria_id" value={libro.categoria_id || ''} onChange={cambiar} required>
          <option value="">Seleccionar categoría</option>
          {categorias.map(categoria => <option key={categoria.id} value={categoria.id}>{categoria.nombre}</option>)}
        </select>
        <button>Guardar</button>
        <button type="button" onClick={() => navegar('/libros')}>Cancelar</button>
      </form>
    </main>
  );
}

export default ActualizarLibro;
