import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {authApi} from "../services/gameupApi";

import "./Login.css";

function Registro() {
    const navigate = useNavigate();

    const [enviando,setEnviando]=useState(false);
    const [nombre, setNombre] = useState("");
    const [correo, setCorreo] = useState("");
    const [contrasena, setContrasena] = useState("");
    const [error, setError] = useState("");

    const crearCuenta = async (e) => {
        e.preventDefault();setError('');
        if(!nombre.trim()||!correo.trim()||contrasena.length<12){setError('Completa los campos e ingresa una contraseña de al menos 12 caracteres.');return;}
        setEnviando(true);
        try{await authApi.register(nombre,correo,contrasena);navigate('/login');}
        catch(e){setError(e.message);}finally{setEnviando(false);}
    };

    return (
        <main className="login-page">

            <div className="auth-layout">
                <aside className="auth-intro">
                    <p className="login-logo">GAMEUP / TU COLECCIÓN</p>
                    <h2>Construye tu propia colección.</h2>
                    <p>Tu espacio para organizar los videojuegos que más te gustan.</p>
                    <ul className="auth-perks"><li>▦ Guarda tus favoritos</li><li>✓ Registra tu progreso</li><li>✦ Explora el catálogo</li></ul>
                </aside>
                <div className="login-card">

                <h1>
                    Crear una cuenta
                </h1>

                <p className="login-descripcion">
                    Regístrate para comenzar a utilizar GameUp.
                </p>

                <form onSubmit={crearCuenta}>

                    <div className="login-campo">
                        <label htmlFor="registro-nombre">
                            Nombre
                        </label>

                        <input
                            id="registro-nombre" type="text" autoComplete="name"

                            value={nombre}
                            onChange={(e) => setNombre(e.target.value)}
                            placeholder="Ingresa tu nombre"
                        />
                    </div>

                    <div className="login-campo">
                        <label htmlFor="registro-correo">
                            Correo electrónico
                        </label>

                        <input
                            id="registro-correo" type="email" autoComplete="email"

                            value={correo}
                            onChange={(e) => setCorreo(e.target.value)}
                            placeholder="ejemplo@correo.com"
                        />
                    </div>

                    <div className="login-campo">
                        <label htmlFor="registro-contrasena">
                            Contraseña
                        </label>

                        <input
                            id="registro-contrasena" type="password" autoComplete="new-password"

                            value={contrasena}
                            onChange={(e) => setContrasena(e.target.value)}
                            placeholder="Mínimo 12 caracteres"
                            minLength={12}
                        />
                    </div>

                    {error && (
                        <p className="login-error" role="alert">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="login-boton" disabled={enviando}
                    >
                        {enviando?"Creando cuenta...":"Crear cuenta"}
                    </button>

                </form>

                <div className="login-registro">
                    <span>
                        ¿Ya tienes una cuenta?{" "}
                    </span>

                    <Link to="/login">
                        Iniciar sesión
                    </Link>
                </div>

            </div>

        </div>
        </main>
    );
}

export default Registro;
