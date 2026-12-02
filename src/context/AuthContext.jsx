import {createContext,useCallback,useContext,useEffect,useMemo,useState} from 'react';
import {authApi} from '../services/gameupApi';
import {setAccessToken,clearAccessToken,refreshSession} from '../services/api';
const Context=createContext(null);
let inicializacion=null;
function recuperar(){if(!inicializacion)inicializacion=refreshSession().catch(()=>null).finally(()=>{inicializacion=null});return inicializacion;}
export function AuthProvider({children}){
  const [usuario,setUsuario]=useState(null);
  const [cargando,setCargando]=useState(true);
  useEffect(()=>{
    let activo=true;
    recuperar().then(datos=>{if(activo){setUsuario(datos?.usuario || null);setCargando(false);}});
    return ()=>{activo=false};
  },[]);
  useEffect(()=>{
    const expire=()=>{clearAccessToken();setUsuario(null);};
    window.addEventListener('gameup:session-expired',expire);
    return ()=>window.removeEventListener('gameup:session-expired',expire);
  },[]);
  const login=useCallback(async(correo,contrasena)=>{
    const datos=await authApi.login(correo,contrasena);
    setAccessToken(datos.accessToken);setUsuario(datos.usuario);
    return datos.usuario;
  },[]);
  const logout=useCallback(async()=>{
    try{await authApi.logout();}finally{clearAccessToken();setUsuario(null);}
  },[]);
  const value=useMemo(()=>({usuario,cargando,login,logout,esAdmin:usuario?.rol==='ROLE_ADMIN'}),[usuario,cargando,login,logout]);
  return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function useAuth(){const ctx=useContext(Context);if(!ctx)throw Error('AuthProvider no encontrado');return ctx;}
