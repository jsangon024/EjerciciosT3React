import App from "../App";

 function ImprimeTitulo(props){
    return(
        <div>
            <p>Titulo: {props.titulo}</p>
            <p>Descripcion: {props.descripcion}</p>
        </div>
    );
};

export default function AppImprimeTitulo(){
    return(
        <ImprimeTitulo titulo="prueba1" descripcion="prueba1"/>
    );
}