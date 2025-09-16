import { useEffect, useState } from "react";
import InputTarea from "../components/InputTarea";
import Tarea from "../components/Tarea";
import Titulo from "../components/Titulo";
import "../styles/Inicio.css";
import { getData } from "../services/fetch.js";
import ListaTareas from "../components/ListaTareas";
function Inicio() {
  const [tareas, setTareas] = useState([]);

  useEffect(() => {
    const cargarTareas = async () => {
      try {
        const data = await getData("tareas");
        setTareas(data);
      } catch (error) {
        console.error("Error al cargar tareas:", error);
      }
    };

    cargarTareas();
  }, [tareas]);  

  return (
    <div className="cont-componentes">
      <Titulo />
      <InputTarea />
      <ListaTareas lista={tareas} />
    </div>
  );
}

export default Inicio;
