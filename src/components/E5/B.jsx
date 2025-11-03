import { useState } from "react";

const FormularioLogin= () =>{
    const [usuario, setUsuario]= useState("admin");
    const [password, setPassword]= useState("password");
    return(
        <div>
            <input type="text" value={usuario} onChange={(e)=> setUsuario(e.target.value)} />
            <input type="text" value={password} onChange={(e)=>setPassword(e.target.value)} />
            <p>Usuario: {usuario}</p>
            <p>Contraseña: {password}</p>
        </div>
    )

}

export default FormularioLogin;