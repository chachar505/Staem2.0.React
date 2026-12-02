import {Navigate,useLocation} from 'react-router-dom';
import {useAuth} from '../context/AuthContext';
export default function ProtectedRoute({children,admin=false}){
 const {usuario,cargando,esAdmin}=useAuth(); const location=useLocation();
 if(cargando)return <p className="estado-api">Comprobando sesión...</p>;
 if(!usuario)return <Navigate to="/login" replace state={{from:location.pathname}}/>;
 if(admin&&!esAdmin)return <Navigate to="/" replace/>;
 return children;
}
