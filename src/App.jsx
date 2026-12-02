import {BrowserRouter,Routes,Route,Link,useLocation} from 'react-router-dom';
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
function AppShell() {
 const {pathname}=useLocation();
 const administracion=pathname.replace(/\/+$/,"")==="/admin";
 return <div className={administracion ? "app" : "app gameup-public"}><Navbar/><main className="main-content"><Routes>
  <Route path="/" element={<Inicio/>}/>
  <Route path="/catalogo" element={<Catalogo/>}/>
  <Route path="/videojuego/:id" element={<DetalleVideojuego/>}/>
  <Route path="/biblioteca" element={<ProtectedRoute><Biblioteca/></ProtectedRoute>}/>
  <Route path="/contacto" element={<Contacto/>}/>
  <Route path="/login" element={<Login/>}/>
  <Route path="/registro" element={<Registro/>}/>
  <Route path="/admin" element={<ProtectedRoute admin><Administracion/></ProtectedRoute>}/>
  <Route path="*" element={<main className="estado-api"><h1>Página no encontrada</h1></main>}/>
</Routes></main>
 {!administracion && <footer className="gameup-footer">
  <div className="gameup-footer-inner">
   <div><Link className="gameup-footer-logo" to="/">Game<span>Up</span></Link><p>Tu mundo de videojuegos, en un solo lugar.</p></div>
   <nav aria-label="Enlaces del pie de página"><Link to="/">Inicio</Link><Link to="/catalogo">Catálogo</Link><Link to="/contacto">Contacto</Link></nav>
   <span className="gameup-footer-version">GAMEUP 3.0</span>
  </div>
 </footer>}
 </div>;
}
function App(){return <BrowserRouter><AuthProvider><AppShell/></AuthProvider></BrowserRouter>}
export default App;
