// const TextoInicial= ({texto})=>{
//     return texto
// }

import { useState } from "react"

const TextoInicial= ({textoInicial})=>{
    const [texto, SetTexto] = useState(textoInicial);
    return(
        <div>
            <p>{texto}</p>
            <input type="text" value={texto} onChange={(e) =>SetTexto(e.target.value)} />
        </div>
    )
    
}

const AppTexto = () =>{
    return <TextoInicial textoInicial="Primer Texto"/>
}

export default AppTexto;