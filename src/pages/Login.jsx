import { useState } from "react";
import { Link,useLocation,useNavigate } from "react-router-dom";
import {useAuth} from "../context/AuthContext";

import "./Login.css";

function Login() {
    const {login}=useAuth();const navigate=useNavigate();const location=useLocation();
    const [enviando,setEnviando]=useState(false);
    const [correo, setCorreo] = useState("");
    const [contrasena, setContrasena] = useState("");
    const [error, setError] = useState("");

    const iniciarSesion = async (e) => {
        e.preventDefault();setError('');setEnviando(true);
        try{await login(correo,contrasena);navigate(location.state?.from||'/',{replace:true});}
        catch(e){setError(e.message);}finally{setEnviando(false);}
    };

    return (
        <main className="login-page">

            <div className="auth-layout">
                <aside className="auth-intro">
                    <p className="login-logo">GAMEUP / TU COLECCIÓN</p>
                    <h2>Tu próxima aventura te espera.</h2>
                    <p>Vuelve a descubrir tus favoritos y continúa tu colección.</p>
                    <ul className="auth-perks"><li>▦ Tu biblioteca personal</li><li>✓ Organiza tus juegos</li><li>✦ Descubre nuevos títulos</li></ul>
                </aside>
                <div className="login-card">



                <h1>
                    Iniciar sesión
                </h1>

                <p className="login-descripcion">
                    Ingresa a tu cuenta para acceder a tu biblioteca.
                </p>

                <form onSubmit={iniciarSesion}>

                    <div className="login-campo">
                        <label htmlFor="correo">
                            Correo electrónico
                        </label>

                        <input
                            id="correo"
                            type="email" autoComplete="email"
                            value={correo}
                            onChange={(e) => setCorreo(e.target.value)}
                            placeholder="ejemplo@correo.com"
                        />
                    </div>

                    <div className="login-campo">
                        <label htmlFor="contrasena">
                            Contraseña
                        </label>

                        <input
                            id="contrasena"
                            type="password" autoComplete="current-password"
                            value={contrasena}
                            onChange={(e) => setContrasena(e.target.value)}
                            placeholder="Ingresa tu contraseña"
                        />
                    </div>

                    {error && (
                        <p className="login-error">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="login-boton" disabled={enviando}
                    >
                        {enviando ? "Conectando..." : "Iniciar sesión"}
                    </button>

                </form>

                <div className="login-registro">
                    <p>
                        ¿No tienes una cuenta?
                    </p>

                    <Link to="/registro">
                        Crear una cuenta
                    </Link>
                </div>

            </div>

        </div>
        </main>
    );
}

export default Login;
