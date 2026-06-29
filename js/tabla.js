const tablaBandas = document.getElementById("tablaBandas");


function renderizarTabla(bandas, eliminarBanda, cambiarEstadoFormulario){

    console.log("renderizarTabla: entrando a función para mostrar la tabla y las bandas en nuestra interfaz");

    //1.-Limpio la tabla por si hay elementos.
    tablaBandas.replaceChildren();

    console.log("renderizarTabla: Elementos desactualizados de la banda eliminados.");

    console.log("renderizadrTabla: Entrando a ciclo for para extraer objetos de repositorio.js y convertirlos a tabla.")
    //2.-Recorro mi Array para obtener los objetos de este
    for(let i = 0; i < bandas.length; i++){

        console.log("RenderizarTabla: creando fila:",i+1," de ",bandas.length);

        const fila = crearFila(bandas[i], eliminarBanda, cambiarEstadoFormulario);
        tablaBandas.appendChild(fila);

        console.log("RenderizarTabla: fila:",i+1," de ",bandas.length," creada.");

    }   

}


function crearFila(banda, eliminarBanda, cambiarEstadoFormulario){

    const refBanda = banda;
    const refEliminarBanda = eliminarBanda;
    const refCambiarEstadoFormulario = cambiarEstadoFormulario;




    console.log("crearFila: entrando a función para crear fila en tabla.js" );

    //creo la fila que llevará todos los datos.
    const fila = document.createElement("tr");
    
    //crep las celdas de mi fila.
    const celdaNombre = document.createElement("td");
    const celdaMunicipio = document.createElement("td");
    const celdaFecha = document.createElement("td");
    const celdaDescripcion = document.createElement("td");

    //Los botones de mi fila.
    const btnEliminar = document.createElement("button");
    const btnActualizar = document.createElement("button");

    //Le pongo nombre a mis botones.
    btnEliminar.textContent = "Eliminar";
    btnActualizar.textContent = "Actualizar";

    //lleno mis celdas.
    celdaNombre.textContent = refBanda.nombre;
    celdaMunicipio.textContent = refBanda.municipio;
    celdaFecha.textContent = refBanda.fechaInicio;
    celdaDescripcion.textContent = refBanda.descripcion;

    //Agregando celdas a fila.
    fila.appendChild(celdaNombre);
    fila.appendChild(celdaMunicipio);
    fila.appendChild(celdaFecha);
    fila.appendChild(celdaDescripcion);


    //Comportamiento boton eliminar.
    btnEliminar.addEventListener("click", ()=>{

        //Se llamó al servicio eliminar.
        refEliminarBanda(refBanda.id);

    })

    //Comportamiento boton actualizar.
    btnActualizar.addEventListener("click",()=>{
        
            
        //Se llamó al servicio actualizar.
        refCambiarEstadoFormulario(refBanda.id, refBanda);
        
    });

    fila.appendChild(btnEliminar);
    fila.appendChild(btnActualizar);

    return fila;
}

export{crearFila, renderizarTabla};