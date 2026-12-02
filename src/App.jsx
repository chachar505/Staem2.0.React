import {BrowserRouter,Routes,Route} from 'react-router-dom';
import Navbar from './components/Navbar';
import {AuthProvider} from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Inicio from './pages/Inicio';
import Catalogo from './pages/Catalogo';
import Biblioteca from './pages/Biblioteca';
import Contacto from './pages/Contacto';
import DetalleVideojuego from './pages/DetalleVideojuego';
import Login from './pages/Login';
import Registro from './pages/Registro';
import Administracion from './pages/Administracion';
import './App.css';
function App(){return <BrowserRouter><AuthProvider><div className="app"><Navbar/><main className="main-content"><Routes>
  <Route path="/" element={<Inicio/>}/>
  <Route path="/catalogo" element={<Catalogo/>}/>
  <Route path="/videojuego/:id" element={<DetalleVideojuego/>}/>
  <Route path="/biblioteca" element={<ProtectedRoute><Biblioteca/></ProtectedRoute>}/>
  <Route path="/contacto" element={<Contacto/>}/>
  <Route path="/login" element={<Login/>}/>
  <Route path="/registro" element={<Registro/>}/>
  <Route path="/admin" element={<ProtectedRoute admin><Administracion/></ProtectedRoute>}/>
  <Route path="*" element={<main className="estado-api"><h1>Página no encontrada</h1></main>}/>
</Routes></main></div></AuthProvider></BrowserRouter>}
export default App;
