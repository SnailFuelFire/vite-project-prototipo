import { useState } from "react";



const App = () => {
  const [email, setEmail] = useState("");
  const [emailValid, setEmailValid] = useState(null);
  const [password, setPassword] = useState("");
  const [passwordValid, setPasswordValid] = useState(null);
  const [nombre, setNombre] = useState("");
  const [nombreValid, setNombreValid] = useState(null);
  const [apellido, setApellido] = useState("");
  const [apellidoValid, setApellidoValid] = useState(null);
  const [confirm, setConfirm] = useState("");
  const [confirmValid, setConfirmValid] = useState(null);
  
  const validateEmail = (value) => {
    const isValid = value.trim() !== "" && /\S+@\S+\.\S+/.test(value);
    setEmailValid(isValid)
    return isValid;
  }
  
  const validatePassword = (value) => {
    const isValid = value.trim() !== "" && /[a-zA-Z\d]{8,}$/.test(value);
    setPasswordValid(isValid);
    return isValid;
  }

const validateNombre = (value) => {
  const isValid = value.trim() !== "";
  setNombreValid(isValid);
  return isValid;
};

const validateApellido = (value) => {
  const isValid = value.trim() !== "";
  setApellidoValid(isValid);
  return isValid;
};

const validateConfirm = (value) => {
  const isValid = value.trim() !== "" && value === password;
  setConfirmValid(isValid);
  return isValid;
};


const handleSubmit = () => {
  validateNombre(nombre);
  validateApellido(apellido);
  validateEmail(email);
  validatePassword(password);
  validateConfirm(confirm);
};
  
  
  return (
    <>
    <section className="min-h-screen flex items-center justify-center font-mono bg-gray-300">
      <div className="flex shadow-2xl">
        <div className="flex flex-col items-center justify-center text-center p-20 gap-8 bg-white rounded-2xl">
          
            <h1 className="text-5xl font-bold text-blue-600">EasyShop</h1>
            
            <h2 className="text-xl font-bold">Crear cuenta</h2>
          

          <div className="flex flex-col text-2xl text-left gap-1">
            <span className="text-sm">Nombre</span>
            <input type="text" 
            placeholder="Nombre" 
            className="rounded-md p-1 border-2 outline-none focus:border-blue-600"
            value={nombre}
            onChange={(e) => {
            setNombre(e.target.value);
            validateNombre(e.target.value);
            }} />
            {nombreValid === false && (
            <span className="error text-sm text-red-400">El nombre es obligatorio.</span>
            )}
            
          </div>

          <div className="flex flex-col text-2xl text-left gap-1">
            <span className="text-sm">Apellido</span>
            <input type="text" 
            placeholder="Apellido" 
            className="rounded-md p-1 border-2 outline-none focus:border-blue-600"
            value={apellido}
            onChange={(e) => {
              setApellido(e.target.value);
              validateApellido(e.target.value);
            }} />
            {apellidoValid === false && (
            <span className="error text-sm text-red-400">El apellido es obligatorio.</span>
            )}
            
          </div>
          
          <div className="flex flex-col text-2xl text-left gap-1">
            <span className="text-sm">Correo Electrónico</span>
            <input 
            type="email" 
            id="email" 
            placeholder="Correo Electrónico" 
            className="rounded-md p-1 border-2 outline-none focus:border-blue-600"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              validateEmail(e.target.value)
            }} />
            {emailValid === false && (
            <span className="error text-sm text-red-400">Ingrese un correo electrónico válido.</span>
            )}
            
          </div>

          <div className="flex flex-col text-2xl text-left gap-1">
            <span className="text-sm">Contraseña</span>
            <input type="password"
            id="password" 
            placeholder="Contraseña" 
            className="rounded-md p-1 border-2 outline-none focus:border-blue-600"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              validatePassword(e.target.value);
            }} />
            
            {passwordValid === false && (
            <span className="error text-sm text-red-400">La contraseña debe tener mínimo <br /> 8 caracteres.</span>
            )}
            
          </div>

          <div className="flex flex-col text-2xl text-left gap-1">
            <span className="text-sm">Confirmar Contraseña</span>
            <input 
            type="password"  
            placeholder="Confirmar contraseña" 
            className="rounded-md p-1 border-2 outline-none focus:border-blue-600"
            value={confirm}
            onChange={(e) => {
              setConfirm(e.target.value);
              validateConfirm(e.target.value);
            }}
            
            />
            {confirmValid === false && (
            <span className="error text-sm text-red-400">Las contraseñas no coinciden.</span>
            )}
            
            
          </div>
            

            
          <button 
          onClick={handleSubmit}
          className="px-10 py-2 text-2xl rounded-md text-white bg-blue-700 hover:bg-blue-400">Crear cuenta</button>

          <a href="#" className="text-blue-400 hover:underline">¿Ya tenés cuenta? Iniciar sesión.</a>
        </div>
      </div>
    </section>
    </>
  )
}

export default App
