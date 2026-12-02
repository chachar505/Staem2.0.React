import {api} from './api';
const ruta='/api/v1';
export const juegosApi={
  listar:()=>api(`${ruta}/videojuegos`),
  detalle:(id)=>api(`${ruta}/videojuegos/${encodeURIComponent(id)}`),
  crear:(juego)=>api(`${ruta}/videojuegos`,{method:'POST',body:juego}),
  editar:(id,juego)=>api(`${ruta}/videojuegos/${id}`,{method:'PUT',body:juego}),
  eliminar:(id)=>api(`${ruta}/videojuegos/${id}`,{method:'DELETE'})
};
export const bibliotecaApi={
  listar:()=>api(`${ruta}/biblioteca`),
  agregar:(videojuegoId)=>api(`${ruta}/biblioteca`,{method:'POST',body:{videojuegoId}}),
  estado:(id,estadoBiblioteca)=>api(`${ruta}/biblioteca/${id}`,{method:'PATCH',body:{estadoBiblioteca}}),
  quitar:(id)=>api(`${ruta}/biblioteca/${id}`,{method:'DELETE'})
};
export const usuariosApi={listar:()=>api(`${ruta}/usuarios`)};
export const authApi={
  register:(nombre,correo,contrasena)=>api(`${ruta}/auth/register`,{method:'POST',body:{nombre,correo,contrasena}}),
  login:(correo,contrasena)=>api(`${ruta}/auth/login`,{method:'POST',body:{correo,contrasena}}),
  logout:()=>api(`${ruta}/auth/logout`,{method:'POST'}),
};
