import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import TablaUsuarios from './components/usuarios/TablaUsuarios';
import ActualizarUsuario from './components/usuarios/ActualizarUsuario';
import TablaAutores from './components/autores/TablaAutores';
import ActualizarAutor from './components/autores/ActualizarAutor';
import TablaCategorias from './components/categorias/TablaCategorias';
import ActualizarCategoria from './components/categorias/ActualizarCategoria';
import TablaLibros from './components/libros/TablaLibros';
import ActualizarLibro from './components/libros/ActualizarLibro';
import TablaPrestamos from './components/prestamos/TablaPrestamos';
import ActualizarPrestamo from './components/prestamos/ActualizarPrestamo';

function App() {
  return (
    <BrowserRouter>
      <h1>Sistema de Gestión de Biblioteca</h1>
      <nav>
        <Link to="/usuarios">Usuarios</Link> | <Link to="/autores">Autores</Link> |{' '}
        <Link to="/categorias">Categorías</Link> | <Link to="/libros">Libros</Link> |{' '}
        <Link to="/prestamos">Préstamos</Link>
      </nav>
      <Routes>
        <Route path="/" element={<TablaUsuarios />} />
        <Route path="/usuarios" element={<TablaUsuarios />} />
        <Route path="/actualizarUsuario/:id" element={<ActualizarUsuario />} />
        <Route path="/autores" element={<TablaAutores />} />
        <Route path="/actualizarAutor/:id" element={<ActualizarAutor />} />
        <Route path="/categorias" element={<TablaCategorias />} />
        <Route path="/actualizarCategoria/:id" element={<ActualizarCategoria />} />
        <Route path="/libros" element={<TablaLibros />} />
        <Route path="/actualizarLibro/:id" element={<ActualizarLibro />} />
        <Route path="/prestamos" element={<TablaPrestamos />} />
        <Route path="/actualizarPrestamo/:id" element={<ActualizarPrestamo />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
