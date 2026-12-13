
 let tareas = [ // Creamos un array con objetos
    { id: 1, nombre: "Tarea 1", completada: false}, //cada objeto tiene propiedades que son id, nombre y completada
    { id: 2, nombre: "Tarea 2", completada: true},
]


// FUNCION AGREGAR TAREA
export const agregarTarea = (nombreTarea) => { // Creamos una función para agregar tareas y en los parentesis recibimos el nombre de la tarea
    const nuevaTarea = { // Creamos un objeto con la nueva tarea
        id: tareas.length === 0 ? 1 : tareas[tareas.length - 1].id + 1, // Asignamos un id a la nueva tarea
        nombre: nombreTarea, // Asignamos el nombre de la tarea
        completada: false // Asignamos el estado de la tarea como incompleta

    };
    tareas.push(nuevaTarea);
    return nuevaTarea; // Retornamos la nueva tarea
};

// FUNCION COMPLETAR TAREA
export const completarTarea = (id) => { 
   let buscarTarea = tareas.find((tarea) => tarea.id === id) 
   if (buscarTarea) { 
    buscarTarea.completada = true
    return buscarTarea
   }
    else { 
        buscarTarea = null 
        return buscarTarea
    }
    
   
}

// FUNCION ELIMINAR TAREA
export const eliminarTarea = (id) => { // Creamos una función para eliminar tareas y en los parentesis recibimos el id de la tarea
    const cantidadInicial = tareas.length; // Guardamos la cantidad inicial de tareas
    tareas = tareas.filter((tarea) => tarea.id !== id); //
    return tareas.length < cantidadInicial;
};


// FUNCION FILTRAR POR ESTADO
export const filtrarPorEstado = (estado) => {
    const tareasFiltradas = tareas.filter((tarea) => tarea.completada === estado)

    tareasFiltradas.forEach((tareaFiltrada) => {
        console.log(`ID : ${tareaFiltrada.id}, Nombre de la tarea: ${tareaFiltrada.nombre}, Estado de la tarea: ${tareaFiltrada.completada === true ? "Completada" : "Incompleta"}`)
    })
}

export const mostrarResumen = () => {
    const ResumenDeTareas = tareas.length
    const TareasCompletadas = tareas.filter((tarea) => tarea.completada === true).length
    const TareasIncompletas = tareas.filter((tarea) => tarea.completada === false).length
    
}
