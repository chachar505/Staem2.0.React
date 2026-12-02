import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {authApi} from "../services/gameupApi";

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
        <main className="container py-5">

            <div className="mx-auto" style={{ maxWidth: "500px" }}>

                <h1 className="mb-3">
                    Crear una cuenta
                </h1>

                <p className="text-muted mb-4">
                    Regístrate para comenzar a utilizar GameUp.
                </p>

                <form onSubmit={crearCuenta}>

                    <div className="mb-3">
                        <label className="form-label">
                            Nombre
                        </label>

                        <input
                            type="text"
                            className="form-control"
                            value={nombre}
                            onChange={(e) => setNombre(e.target.value)}
                            placeholder="Ingresa tu nombre"
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">
                            Correo electrónico
                        </label>

                        <input
                            type="email"
                            className="form-control"
                            value={correo}
                            onChange={(e) => setCorreo(e.target.value)}
                            placeholder="ejemplo@correo.com"
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">
                            Contraseña
                        </label>

                        <input
                            type="password"
                            className="form-control"
                            value={contrasena}
                            onChange={(e) => setContrasena(e.target.value)}
                            placeholder="Mínimo 12 caracteres"
                            minLength={12}
                        />
                    </div>

                    {error && (
                        <p className="text-danger">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="btn btn-primary w-100"
                    >
                        {enviando?"Creando cuenta...":"Crear cuenta"}
                    </button>

                </form>

                <div className="mt-4">
                    <span>
                        ¿Ya tienes una cuenta?{" "}
                    </span>

                    <Link to="/login">
                        Iniciar sesión
                    </Link>
                </div>

            </div>

        </main>
    );
}

export default Registro;