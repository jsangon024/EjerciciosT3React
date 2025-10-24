import { useState } from "react"


const Contador= () =>{
    const [contador, SetContador]= useState(0);
    return(
        <div>
            <p>El valor de contador está en {contador}</p>
            <button onClick={()=> SetContador(contador+1)}>Incrementar Contador</button>
        </div>
    )
}

export default Contador;