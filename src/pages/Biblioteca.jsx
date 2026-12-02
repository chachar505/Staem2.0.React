import { useEffect, useState } from "react";
import { bibliotecaApi } from "../services/gameupApi";
import "./Biblioteca.css";

function Biblioteca() {
    const [biblioteca, setBiblioteca] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    const [busqueda, setBusqueda] = useState("");
    const [filtroEstado, setFiltroEstado] = useState("todos");
    const [filtroGenero, setFiltroGenero] = useState("todos");
    const [filtroPlataforma, setFiltroPlataforma] = useState("todas");

    useEffect(() => {
        let activo = true;
        bibliotecaApi.listar().then(datos => {
            if (activo) setBiblioteca(datos);
        }).catch(e => {
            if (activo) setError(e.message);
        }).finally(() => {
            if (activo) setCargando(false);
        });
        return () => { activo = false; };
    }, []);

    const marcarEstado = async (id, estado) => {
        try { await bibliotecaApi.estado(id, estado); setBiblioteca(await bibliotecaApi.listar()); }
        catch (e) { setError(e.message); }
    };
    const quitarJuego = async (id) => {
        try { await bibliotecaApi.quitar(id); setBiblioteca(await bibliotecaApi.listar()); }
        catch (e) { setError(e.message); }
    };

    const generos = [...new Set(biblioteca.map(juego => juego.genero))];
    const plataformas = [...new Set(biblioteca.map(juego => juego.plataforma))];
    const totalJugados = biblioteca.filter(juego => juego.estadoBiblioteca === "jugado").length;
    const totalPendientes = biblioteca.filter(juego => juego.estadoBiblioteca === "pendiente").length;
    const progreso = biblioteca.length ? Math.round(totalJugados / biblioteca.length * 100) : 0;
    const juegosFiltrados = biblioteca.filter(juego =>
        juego.nombre.toLowerCase().includes(busqueda.toLowerCase()) &&
        (filtroGenero === "todos" || juego.genero === filtroGenero) &&
        (filtroPlataforma === "todas" || juego.plataforma === filtroPlataforma) &&
        (filtroEstado === "todos" || juego.estadoBiblioteca === filtroEstado)
    );
    const limpiarFiltros = () => {
        setBusqueda("");
        setFiltroEstado("todos");
        setFiltroGenero("todos");
        setFiltroPlataforma("todas");
    };

    const mostrarJuego = (juego) => {
        const jugado = juego.estadoBiblioteca === "jugado";
        return (
            <article className="bib-card" key={juego.id}>
                <div className="bib-cover">
                    <div className="gameup-cover">
                        <img className="gameup-cover-bg" src={juego.imagen} alt="" aria-hidden="true" loading="lazy" />
                        <img className="gameup-cover-main" src={juego.imagen} alt={juego.nombre} loading="lazy" />
                    </div>
                    <span className={jugado ? "bib-badge bib-done" : "bib-badge bib-pending"}>
                        {jugado ? "✓ Jugado" : "◷ Pendiente"}
                    </span>
                </div>
                <div className="bib-card-body">
                    <h3>{juego.nombre}</h3>
                    <div className="bib-tags">
                        <span>{juego.genero}</span><span>{juego.plataforma}</span>
                    </div>
                    <div className="bib-actions">
                        <button className="bib-primary" onClick={() => marcarEstado(juego.id, jugado ? "pendiente" : "jugado")}>
                            {jugado ? "Marcar pendiente" : "Marcar jugado"}
                        </button>
                        <button className="bib-remove" onClick={() => quitarJuego(juego.id)} aria-label={"Quitar " + juego.nombre}>Quitar</button>
                    </div>
                </div>
            </article>
        );
    };

    return (
        <div className="biblioteca-page">
            <div className="bib-container">
                <header className="bib-hero">
                    <div>
                        <p className="bib-eyebrow">GAMEUP / TU COLECCIÓN</p>
                        <h1>Mi biblioteca</h1>
                        <p className="bib-subtitle">Tus juegos, tus aventuras y todo lo que está por jugar.</p>
                        <div className="bib-progress-label"><span>Progreso de tu colección</span><strong>{cargando ? "—" : progreso + "%"}</strong></div>
                        <div className="bib-progress" role="progressbar" aria-label="Progreso de juegos jugados" aria-valuenow={progreso} aria-valuemin={0} aria-valuemax={100}>
                            <span style={{ width: progreso + "%" }} />
                        </div>
                    </div>
                    <div className="bib-stats">
                        {[["▦", biblioteca.length, "Total"], ["✓", totalJugados, "Jugados"], ["◷", totalPendientes, "Pendientes"]].map(([icono, cantidad, etiqueta]) => (
                            <div className="bib-stat" key={etiqueta}>
                                <span className="bib-stat-icon" aria-hidden="true">{icono}</span>
                                <strong>{cargando ? "—" : cantidad}</strong>
                                <span>{etiqueta}</span>
                            </div>
                        ))}
                    </div>
                </header>

                {error && <p className="bib-error" role="alert">{error}</p>}

                <section className="bib-filters" aria-label="Buscar y filtrar videojuegos">
                    <div className="bib-filter-row">
                        <input type="search" placeholder="Buscar por nombre..." aria-label="Buscar por nombre" value={busqueda} onChange={e => setBusqueda(e.target.value)} />
                        <select value={filtroGenero} onChange={e => setFiltroGenero(e.target.value)} aria-label="Filtrar por género">
                            <option value="todos">Todos los géneros</option>
                            {generos.map(genero => <option key={genero} value={genero}>{genero}</option>)}
                        </select>
                        <select value={filtroPlataforma} onChange={e => setFiltroPlataforma(e.target.value)} aria-label="Filtrar por plataforma">
                            <option value="todas">Todas las plataformas</option>
                            {plataformas.map(plataforma => <option key={plataforma} value={plataforma}>{plataforma}</option>)}
                        </select>
                        <button className="bib-clear" onClick={limpiarFiltros}>Limpiar filtros</button>
                    </div>
                    <div className="bib-tabs" role="group" aria-label="Filtrar por estado">
                        {[["todos", "Todos", biblioteca.length], ["jugado", "Jugados", totalJugados], ["pendiente", "Pendientes", totalPendientes]].map(([valor, etiqueta, cantidad]) => (
                            <button key={valor} aria-pressed={filtroEstado === valor} onClick={() => setFiltroEstado(valor)}>
                                {etiqueta} <span>{cargando ? "—" : cantidad}</span>
                            </button>
                        ))}
                    </div>
                </section>

                <section className="bib-collection" aria-label="Videojuegos guardados">
                    <div className="bib-section-head">
                        <h2>{filtroEstado === "jugado" ? "Videojuegos jugados" : filtroEstado === "pendiente" ? "Videojuegos pendientes" : "Tu colección"}</h2>
                        {!cargando && <span>{juegosFiltrados.length} {juegosFiltrados.length === 1 ? "juego" : "juegos"}</span>}
                    </div>
                    {cargando ? <div className="bib-empty" role="status">Cargando tu biblioteca...</div> : juegosFiltrados.length === 0 ? (
                        <div className="bib-empty">
                            <span className="bib-empty-icon" aria-hidden="true">▦</span>
                            <h3>{error && !biblioteca.length ? "No pudimos cargar tu biblioteca" : biblioteca.length === 0 ? "Tu próxima aventura empieza aquí" : "No hay juegos con estos filtros"}</h3>
                            <p>{error && !biblioteca.length ? "Revisa el mensaje de error." : biblioteca.length === 0 ? "Todavía no tienes videojuegos guardados. Explora el catálogo y añade tus favoritos." : "Prueba otra búsqueda o cambia los filtros."}</p>
                            {biblioteca.length > 0 && <button className="bib-clear" onClick={limpiarFiltros}>Limpiar filtros</button>}
                        </div>
                    ) : <div className="bib-grid">{juegosFiltrados.map(mostrarJuego)}</div>}
                </section>
            </div>
        </div>
    );
}

export default Biblioteca;
