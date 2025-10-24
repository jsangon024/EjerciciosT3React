import App from "../App";

const Boton =(props) =>{
    return (
        <button>{props.texto}</button>
    );
}

const AppBoton=() =>{
    return(
        <Boton texto="TextoPrueba"/>
    );
}

export default AppBoton;