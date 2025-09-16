import React, { useState } from "react";
import "../styles/InputTarea.css";
import { postData } from "../services/fetch.js";
const InputTarea = () => {
  const [nombreTarea, setNombreTarea] = useState("");

  const agregarTarea = async () => {
    const objTarea = {
      nombreTarea: nombreTarea,
      estado:"Pendiente"
    };

    try {
      const respuesta = await postData("tareas", objTarea);
      console.log("Tarea agregada:", respuesta);
      setNombreTarea("");
    } catch (error) {
      console.error("Error al agregar tarea:", error);
    }
  };

  return (
    <div>
      <input
        className="input"
        type="text"
        placeholder="Nombre tarea"
        onChange={(e) => setNombreTarea(e.target.value)}
      />
      <button onClick={agregarTarea} type="button">
        Agregar
      </button>
    </div>
  );
};

export default InputTarea;  
