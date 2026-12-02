import {useEffect,useState} from 'react';
import {juegosApi} from '../services/gameupApi';
export function useJuegos(){
 const [videojuegos,setVideojuegos]=useState([]);
 const [cargando,setCargando]=useState(true);
 const [error,setError]=useState('');
 useEffect(()=>{let activo=true;juegosApi.listar().then(datos=>{if(activo)setVideojuegos(datos);}).catch(e=>{if(activo)setError(e.message);}).finally(()=>{if(activo)setCargando(false);});return()=>{activo=false};},[]);
 return {videojuegos,cargando,error};
}
