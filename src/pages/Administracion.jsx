import {useCallback,useEffect,useState} from 'react';
import {juegosApi,usuariosApi} from '../services/gameupApi';
import './Administracion.css';
const empty={nombre:'',genero:'',plataforma:'PC',anio:2026,imagen:'',enlaceCompra:''};
export default function Administracion(){
 const [juegos,setJuegos]=useState([]);const [usuarios,setUsuarios]=useState([]);
 const [form,setForm]=useState(empty);const [editando,setEditando]=useState(null);
 const [mensaje,setMensaje]=useState('');const [error,setError]=useState('');
 const cargar=useCallback(async()=>{setJuegos(await juegosApi.listar());setUsuarios(await usuariosApi.listar());},[]);
 useEffect(()=>{cargar().catch(e=>setError(e.message));},[cargar]);
 const editar=j=>{setEditando(j.id);setForm({nombre:j.nombre,genero:j.genero,plataforma:j.plataforma,anio:j.anio,imagen:j.imagen,enlaceCompra:j.enlaceCompra||''});window.scrollTo({top:0,behavior:'smooth'});};
 async function guardar(e){e.preventDefault();setError('');setMensaje('');try{
   const data={...form,anio:Number(form.anio)};
   if(editando){await juegosApi.editar(editando,data);setMensaje('Videojuego actualizado en MySQL');}
   else{await juegosApi.crear(data);setMensaje('Videojuego creado en MySQL');}
   setEditando(null);setForm(empty);await cargar();
 }catch(err){setError(err.message);}}
 async function borrar(id){if(!confirm('¿Eliminar este videojuego del catálogo?'))return;
  try{await juegosApi.eliminar(id);setMensaje('Videojuego eliminado');await cargar();}
  catch(e){setError(e.message);}}
 return <main className="admin-page"><header><p>GAMEUP · PANEL ADMINISTRATIVO</p><h1>Administrar videojuegos</h1><span>CRUD de Spring Boot conectado con MySQL</span></header>
 {error&&<p role="alert" className="alert alert-danger">{error}</p>}
 {mensaje&&<p role="status" className="alert alert-success">{mensaje}</p>}
 <form className="admin-form" onSubmit={guardar}><h2>{editando?'Editar videojuego':'Agregar videojuego'}</h2>
 {['nombre','genero','plataforma','anio','imagen','enlaceCompra'].map(campo=><label key={campo}>{campo==='anio'?'Año':campo==='enlaceCompra'?'Enlace de compra':campo.charAt(0).toUpperCase()+campo.slice(1)}
 <input className="form-control" type={campo==='anio'?'number':'text'} min={campo==='anio'?1970:undefined} max={campo==='anio'?2100:undefined} required={campo!=='enlaceCompra'} value={form[campo]} onChange={e=>setForm({...form,[campo]:e.target.value})}/></label>)}
 <div className="admin-actions"><button className="btn btn-primary" type="submit">{editando?'Guardar cambios':'Crear videojuego'}</button>
 {editando&&<button type="button" className="btn btn-secondary" onClick={()=>{setEditando(null);setForm(empty);}}>Cancelar edición</button>}</div></form>
 <section><h2>Videojuegos ({juegos.length})</h2><div className="table-responsive"><table className="table table-striped"><thead><tr><th>ID</th><th>Nombre</th><th>Género</th><th>Acciones</th></tr></thead><tbody>{juegos.map(j=><tr key={j.id}><td>{j.id}</td><td>{j.nombre}</td><td>{j.genero}</td><td><button className="btn btn-sm btn-outline-primary me-2" onClick={()=>editar(j)}>Editar</button><button className="btn btn-sm btn-outline-danger" onClick={()=>borrar(j.id)}>Eliminar</button></td></tr>)}</tbody></table></div></section>
 <section><h2>Usuarios registrados ({usuarios.length})</h2><p>Vista informativa solo para administradores.</p><div className="table-responsive"><table className="table"><thead><tr><th>ID</th><th>Nombre</th><th>Correo</th><th>Rol</th></tr></thead><tbody>{usuarios.map(u=><tr key={u.id}><td>{u.id}</td><td>{u.nombre}</td><td>{u.correo}</td><td>{u.rol.replace('ROLE_','')}</td></tr>)}</tbody></table></div></section>
 </main>;
}
