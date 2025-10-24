const Producto = ({nombre, precio}) =>{
    return(
        <div>
            <h2>Nombre: {nombre}</h2>
            <p>Precio: {precio}</p>
        </div>
    )
}

const AppProducto3=() =>{
    return <Producto nombre="Producto caca" precio="200 leuros"/>
}

export default AppProducto3