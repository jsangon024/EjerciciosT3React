import Producto from "./Producto";

const AppProductos=() =>{
    const lista=[
        {id:1, nombre: "Alpargata", precio: "Ser Madre"},
        {id: 2, nombre: "Zapatilla", precio: "Maestría en Alpargata"},
        {id: 3, nombre: "Pantufla", precio: "Maestría en Zapatilla"}
    ];
    return(
        <div>
            {lista.map(prod =>(
                <Producto
                id={prod.id}
                nombre={prod.nombre}
                precio={prod.precio}/>
            ))}
        </div>
    )
}

export default AppProductos