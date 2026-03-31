import { useState, useContext } from "react";
import { UserContext } from "../context/UserContext"; 

const LoginPage = () => {
   
    const { setToken } = useContext(UserContext);

    const correodePrueba = "email123@gmail.com";
    const contraseñadePrueba = "123123";

    const [contraseña, setContraseña] = useState("");
    const [email, setEmail] = useState("");
    const [error, setError] = useState(false);
    const [errorLargo, seterrorLargo] = useState(false);
    const [contraseñaError, setcontraseñaError] = useState(false);

    const validarDatos = (e) => {
        e.preventDefault();

    
        setError(false);
        setcontraseñaError(false);
        seterrorLargo(false);

        let hayError = false;

        // Validaciones
        if (!email.trim() || !contraseña.trim()) {
            setError(true);
            hayError = true;
        }

        if (contraseña.length < 6) {
            seterrorLargo(true);
            hayError = true;
        }

        if (email !== correodePrueba || contraseña !== contraseñadePrueba) {
            setcontraseñaError(true);
            hayError = true;
        }

        
        if (!hayError) {
            alert("Autenticación correcta! Ingresaste al sistema");
            setToken(true); 
        }
    };

    return (
        <div className="container mt-5" style={{ maxWidth: '400px' }}>
            <h1 className="text-center">Formulario de Ingreso</h1>
            <form className="formulario shadow p-4 rounded bg-light" onSubmit={validarDatos}>
                
                {error && <div className="alert alert-danger p-2">Todos los campos son obligatorios</div>}
                {errorLargo && <div className="alert alert-warning p-2">La contraseña debe tener 6 o más caracteres</div>}
                {contraseñaError && <div className="alert alert-danger p-2">Credenciales incorrectas</div>}

                <div className="form-group mb-3">
                    <label className="form-label">Email</label>
                    <input 
                        type="email" 
                        name="email" 
                        className="form-control" 
                        onChange={(e) => setEmail(e.target.value)} 
                        placeholder="email123@gmail.com"
                    />
                </div>
                <div className="form-group mb-3">
                    <label className="form-label">Contraseña</label>
                    <input 
                        type="password" 
                        name="contraseña" 
                        className="form-control" 
                        onChange={(e) => setContraseña(e.target.value)} 
                        placeholder="123123"
                    />
                </div>

                <div className="text-center">
                    <button type="submit" className="btn btn-primary w-100">Ingresar</button>
                </div>
            </form>

            <div className="mt-4 p-3 border rounded bg-white text-center">
                <h6>🔑 Credenciales de prueba:</h6>
                <small className="d-block text-muted">Email: {correodePrueba}</small>
                <small className="d-block text-muted">Contraseña: {contraseñadePrueba}</small>
            </div>
        </div>
    );
};

export default LoginPage;