import { useState } from "react";

const Interruptor=() =>{
    const [encendido, setEncendido] = useState(true);
    return(
        <div>
        <button onClick={()=>{setEncendido(!encendido)}}>
            {encendido? "Encendido" : "Apagado"}
        </button>
        {encendido && <p>Texto que desaparece</p>}
        </div>
    )
}

export default Interruptor;