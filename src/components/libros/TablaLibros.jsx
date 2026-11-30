import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function TablaLibros() {
  let navegar = useNavigate();
  let [libros, setLibros] = useState([]);
  let [autores, setAutores] = useState([]);
  let [categorias, setCategorias] = useState([]);
  let [libro, setLibro] = useState({
    titulo: '', isbn: '', anio_publicacion: '', cantidad: '', autor_id: '', categoria_id: ''
  });

  function consultar() {
    fetch('http://localhost:3000/api/libros').then(res => res.json()).then(data => setLibros(data.libros || data));
    fetch('http://localhost:3000/api/autores').then(res => res.json()).then(data => setAutores(data.autores || data));
    fetch('http://localhost:3000/api/categorias').then(res => res.json()).then(data => setCategorias(data.categorias || data));
  }

  useEffect(() => {
    consultar();
  }, []);

  function cambiar(e) {
    setLibro({ ...libro, [e.target.name]: e.target.value });
  }

  function guardar(e) {
    e.preventDefault();
    fetch('http://localhost:3000/api/libros', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(libro)
    })
      .then(res => res.json())
      .then(() => {
        setLibro({ titulo: '', isbn: '', anio_publicacion: '', cantidad: '', autor_id: '', categoria_id: '' });
        consultar();
      });
  }

  function eliminar(id) {
    fetch('http://localhost:3000/api/libros/' + id, { method: 'DELETE' })
      .then(res => res.json())
      .then(() => consultar());
  }

  return (
    <main>
      <h2>Libros</h2>
      <form onSubmit={guardar}>
        <input name="titulo" placeholder="Título" value={libro.titulo} onChange={cambiar} required />
        <input name="isbn" placeholder="ISBN" value={libro.isbn} onChange={cambiar} />
        <input name="anio_publicacion" type="number" placeholder="Año" value={libro.anio_publicacion} onChange={cambiar} />
        <input name="cantidad" type="number" placeholder="Cantidad" value={libro.cantidad} onChange={cambiar} />
        <select name="autor_id" value={libro.autor_id} onChange={cambiar} required>
          <option value="">Seleccionar autor</option>
          {autores.map(autor => <option key={autor.id} value={autor.id}>{autor.nombre}</option>)}
        </select>
        <select name="categoria_id" value={libro.categoria_id} onChange={cambiar} required>
          <option value="">Seleccionar categoría</option>
          {categorias.map(categoria => <option key={categoria.id} value={categoria.id}>{categoria.nombre}</option>)}
        </select>
        <button>Guardar</button>
      </form>
      <table>
        <thead><tr><th>ID</th><th>Título</th><th>ISBN</th><th>Año</th><th>Cantidad</th><th>Autor</th><th>Categoría</th><th>Acciones</th></tr></thead>
        <tbody>
          {libros.map(item => (
            <tr key={item.id}>
              <td>{item.id}</td><td>{item.titulo}</td><td>{item.isbn}</td><td>{item.anio_publicacion}</td><td>{item.cantidad}</td>
              <td>{autores.find(autor => autor.id == item.autor_id)?.nombre || item.autor_id}</td>
              <td>{categorias.find(categoria => categoria.id == item.categoria_id)?.nombre || item.categoria_id}</td>
              <td>
                <button onClick={() => navegar('/actualizarLibro/' + item.id)}>Editar</button>
                <button onClick={() => eliminar(item.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}

export default TablaLibros;
