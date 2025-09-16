import React from 'react'

const Tarea = ({titulo,clickEliminar,clickEditar,estado,clickCompletar}) => {
  return (
    <div>
      <h3>{titulo}</h3>
      <button onClick={clickEliminar}>Eliminar</button>
      <button onClick={clickEditar}>Editar</button>
      <button onClick={clickCompletar}>{estado}</button>
     
    </div>
  )
}

export default Tarea
