import '../E3/styles/style.css'

const Boton = ({ color,texto }) => {
  return <button className={color}>{texto}</button>;
};

const AppBoton3 = () => {
  return (
    <div>
      <Boton color="yellow" texto="Amarillo" />
      <Boton color="blue" texto="Azul" />
      <Boton color="green" texto="Verde" />
    </div>
  );
};

export default AppBoton3;
