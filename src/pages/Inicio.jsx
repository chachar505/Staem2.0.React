import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {useJuegos} from "../hooks/useJuegos";


import "./Inicio.css";

function Inicio() {
    const {videojuegos,cargando,error} = useJuegos();
    const juegosCarrusel = videojuegos.slice(0, 5);
    const cantidad = juegosCarrusel.length;
    const [indice, setIndice] = useState(0);
    const [interactuando, setInteractuando] = useState(false);
    const [enfocado, setEnfocado] = useState(false);
    const actual = cantidad ? indice % cantidad : 0;
    const juegoPrincipal = juegosCarrusel[actual];

    useEffect(() => {
        if (cantidad < 2 || interactuando || enfocado) return;
        const intervalo = window.setInterval(() => {
            setIndice(i => (i + 1) % cantidad);
        }, 5000);
        return () => window.clearInterval(intervalo);
    }, [cantidad, interactuando, enfocado]);

    const juegosDestacados = videojuegos.slice(1, 5);

    return (
        <main className="inicio-page">

            {error && <p className="estado-api" role="alert">{error}</p>}
            {cargando && <p className="estado-api">Cargando catálogo...</p>}
            <section className="inicio-hero">

                <div className="inicio-hero-contenido">

                    <p className="inicio-etiqueta">
                        GameUp
                    </p>

                    <h1>
                        Tu colección de videojuegos,
                        <span> en un solo lugar.</span>
                    </h1>

                    <p className="inicio-descripcion">
                        Explora nuevos títulos, conoce sus detalles
                        y guarda tus videojuegos favoritos en tu
                        propia biblioteca.
                    </p>

                    <div className="inicio-botones">

                        <Link
                            to="/catalogo"
                            className="inicio-boton principal"
                        >
                            Explorar catálogo
                        </Link>

                        <Link
                            to="/biblioteca"
                            className="inicio-boton secundario"
                        >
                            Ver mi biblioteca
                        </Link>

                    </div>

                </div>


                {juegoPrincipal && (
                    <section
                        className="inicio-carrusel"
                        aria-label="Videojuegos destacados"
                        aria-roledescription="carrusel"
                        onMouseEnter={() => setInteractuando(true)}
                        onMouseLeave={() => setInteractuando(false)}
                        onFocusCapture={() => setEnfocado(true)}
                        onBlurCapture={e => {
                            if (!e.currentTarget.contains(e.relatedTarget)) setEnfocado(false);
                        }}
                    >
                        <Link
                            key={juegoPrincipal.id}
                            to={`/videojuego/${juegoPrincipal.id}`}
                            className="juego-principal"
                            aria-label={"Ver detalles de " + juegoPrincipal.nombre}
                        >
                            <div className="gameup-cover">
                                <img className="gameup-cover-bg" src={juegoPrincipal.imagen} alt="" aria-hidden="true" />
                                <img className="gameup-cover-main" src={juegoPrincipal.imagen} alt={juegoPrincipal.nombre} />
                            </div>
                            <div className="juego-principal-info">
                                <p>Videojuego destacado</p>
                                <h2>{juegoPrincipal.nombre}</h2>
                                <span>Ver detalles →</span>
                            </div>
                        </Link>
                    </section>
                )}

            </section>


            <section className="destacados">

                <div className="destacados-encabezado">

                    <div>

                        <p className="seccion-etiqueta">
                            DESCUBRE
                        </p>

                        <h2>
                            Más videojuegos
                        </h2>

                        <p>
                            Revisa algunos de los títulos
                            disponibles en nuestro catálogo.
                        </p>

                    </div>

                    <Link
                        to="/catalogo"
                        className="ver-todos"
                    >
                        Ver catálogo →
                    </Link>

                </div>


                <div className="destacados-grid">

                    {juegosDestacados.map((videojuego) => (
                        <Link
                            key={videojuego.id}
                            to={`/videojuego/${videojuego.id}`}
                            className="destacado-card"
                        >

                            <div className="gameup-cover">
                                <img className="gameup-cover-bg" src={videojuego.imagen} alt="" aria-hidden="true" loading="lazy" />
                                <img className="gameup-cover-main" src={videojuego.imagen} alt={videojuego.nombre} loading="lazy" />
                            </div>

                            <div className="destacado-info">

                                <h3>
                                    {videojuego.nombre}
                                </h3>

                                <p>
                                    {videojuego.genero}
                                </p>

                                <span>
                                    Ver detalles →
                                </span>

                            </div>

                        </Link>
                    ))}

                </div>

            </section>


            <section className="inicio-final">

                <div>

                    <h2>
                        Encuentra tu próximo videojuego
                    </h2>

                    <p>
                        Explora todos los títulos disponibles
                        y agrega tus favoritos a tu biblioteca.
                    </p>

                </div>

                <Link
                    to="/catalogo"
                    className="inicio-boton final"
                >
                    Ver catálogo
                </Link>

            </section>

        </main>
    );
}

export default Inicio;
