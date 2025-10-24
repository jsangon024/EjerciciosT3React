import { useState } from "react"

const Contador2= () =>{
    const[contador, SetContador]= useState(0);
    return(
    <div>
        <p>Vamos a contar: {contador}</p>
        <button onClick={()=>SetContador(contador+1)}>Aumentar</button>
        <button onClick={()=>SetContador(contador-1)}>Disminuir</button>
    </div>
        
    )
}

export default Contador2