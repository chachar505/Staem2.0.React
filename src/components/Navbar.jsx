import {Link,NavLink,useNavigate} from 'react-router-dom';
import {useAuth} from '../context/AuthContext';
import './Navbar.css';
function Navbar(){
 const {usuario,esAdmin,logout}=useAuth(); const navigate=useNavigate();
 async function salir(){try{await logout();}finally{navigate('/');}}
 return <nav className="navbar"><div className="navbar-contenido"><Link to="/" className="navbar-logo">GameUp</Link>
 <div className="navbar-links">
 <NavLink to="/" className={({isActive})=>isActive?'activo':''}>Inicio</NavLink>
 <NavLink to="/catalogo" className={({isActive})=>isActive?'activo':''}>Catálogo</NavLink>
 {usuario&&<NavLink to="/biblioteca" className={({isActive})=>isActive?'activo':''}>Biblioteca</NavLink>}
 <NavLink to="/contacto" className={({isActive})=>isActive?'activo':''}>Contacto</NavLink>
 {esAdmin&&<NavLink to="/admin" className={({isActive})=>isActive?'activo':''}>Administración</NavLink>}
 {usuario?<div className="navbar-usuario-contenedor"><span className="navbar-usuario">{usuario.nombre}</span><button type="button" className="navbar-logout" onClick={salir}>Cerrar sesión</button></div>:<Link to="/login" className="navbar-login">Iniciar sesión</Link>}
 </div></div></nav>;
}
export default Navbar;
