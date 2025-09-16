import React from "react";
import Tarea from "./Tarea";
import { deleteData, patchData } from "../services/fetch";

const ListaTareas = ({ lista }) => {
  async function eliminarTarea(id) {
    const peticionEliminar = await deleteData("tareas", id);
    console.log(peticionEliminar);
  }
  async function completarTarea(estado, id) {
    const nuevoEstado = estado === "pendiente" ? "completada" : "pendiente";
    const respuesta = await patchData("tareas", id, { estado: nuevoEstado });
    console.log("Estado Actualizado", respuesta);
  }

  return (
    <div>
      {lista.map((tarea) => {
        return (
          <Tarea
            key={tarea.id}
            titulo={tarea.nombreTarea}
            estado={tarea.estado}
            clickEliminar={() => eliminarTarea(tarea.id)}
            clickCompletar={()=>completarTarea(tarea.estado,tarea.id)}
          />
        );
      })}
    </div>
  );
};

export default ListaTareas;
