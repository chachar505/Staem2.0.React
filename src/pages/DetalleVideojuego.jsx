import { useParams, Link, useNavigate } from "react-router-dom";
import {useEffect,useState} from "react";
import {useAuth} from "../context/AuthContext";
import {juegosApi,bibliotecaApi} from "../services/gameupApi";


import "./DetalleVideojuego.css";

function DetalleVideojuego() {
    const { id } = useParams();

    const [videojuego,setVideojuego]=useState(null);
    const [cargando,setCargando]=useState(true);
    const [mensaje,setMensaje]=useState('');
    const {usuario}=useAuth();const navigate=useNavigate();
    useEffect(()=>{let activo=true;setCargando(true);juegosApi.detalle(id).then(j=>{if(activo)setVideojuego(j);}).catch(e=>{if(activo)setMensaje(e.message);}).finally(()=>{if(activo)setCargando(false);});return()=>{activo=false};},[id]);
    const agregarJuego = async () => {
        if(!usuario){navigate('/login');return;}
        try{await bibliotecaApi.agregar(videojuego.id);setMensaje(`${videojuego.nombre} fue agregado a tu biblioteca`);}catch(e){setMensaje(e.message);}
    };
    if(cargando)return <main className="detalle-page"><p className="estado-api">Cargando detalles...</p></main>;

    if (!videojuego) {
        return (
            <main className="detalle-page">
                <div className="detalle-no-encontrado">
                    <h1>
                        Videojuego no encontrado
                    </h1>

                    <Link to="/catalogo">
                        Volver al catálogo
                    </Link>
                </div>
            </main>
        );
    }

    return (
        <main className="detalle-page">
            <Link
                to="/catalogo"
                className="detalle-volver"
            >
                ← Volver al catálogo
            </Link>

            {mensaje && <p className="estado-api" role="status">{mensaje}</p>}
            <section className="detalle-card">

                <div className="detalle-imagen gameup-cover">
                    <img className="gameup-cover-bg" src={videojuego.imagen} alt="" aria-hidden="true" />
                    <img className="gameup-cover-main"
                        src={videojuego.imagen}
                        alt={videojuego.nombre}
                    />
                </div>

                <div className="detalle-info">

                    <p className="detalle-etiqueta">
                        VIDEOJUEGO
                    </p>

                    <h1>
                        {videojuego.nombre}
                    </h1>

                    <div className="detalle-datos">

                        <div>
                            <span>Género</span>

                            <strong>
                                {videojuego.genero}
                            </strong>
                        </div>

                        <div>
                            <span>Plataforma</span>

                            <strong>
                                {videojuego.plataforma}
                            </strong>
                        </div>

                        <div>
                            <span>Año</span>

                            <strong>
                                {videojuego.anio}
                            </strong>
                        </div>

                    </div>

                    <div className="detalle-estado">
                        {videojuego.estado}
                    </div>

                    <button
                        className="detalle-boton"
                        onClick={agregarJuego}
                    >
                        Agregar a mi biblioteca
                    </button>

                    {videojuego.enlaceCompra && (
                        <div className="detalle-compra">

                            <p className="detalle-compra-titulo">
                                ¿Dónde comprar?
                            </p>

                            <p className="detalle-compra-texto">
                                Encuentra este videojuego en su tienda oficial.
                            </p>

                            <a
                                href={videojuego.enlaceCompra}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="detalle-tienda"
                            >
                                Ir a la página del juego
                            </a>

                        </div>
                    )}

                </div>

            </section>
        </main>
    );
}

export default DetalleVideojuego;
