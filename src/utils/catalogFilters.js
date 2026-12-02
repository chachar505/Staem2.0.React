// Funciones puras, utilizadas por React y por las pruebas automatizadas.
export function filtrarJuegos(juegos,{busqueda='',genero='',plataforma=''}={}){
 const texto=busqueda.trim().toLocaleLowerCase('es');
 return juegos.filter(juego=>juego.nombre.toLocaleLowerCase('es').includes(texto)&&(!genero||juego.genero===genero)&&(!plataforma||juego.plataforma===plataforma));
}
export function opcionesUnicas(juegos,campo){return [...new Set(juegos.map(j=>j[campo]))].sort((a,b)=>a.localeCompare(b,'es'));}
