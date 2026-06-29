function obtenerBanda(idBanda, datosFormulario) {

    console.log("ObtenerBanda: creando banda nueva desde banda.js.");

    return {

        id: idBanda,
        nombre: datosFormulario.nombre.value,
        municipio: datosFormulario.municipio.value,
        fechaInicio: datosFormulario.fechaInicio.value,
        descripcion: datosFormulario.descripcion.value

    }

}


export { obtenerBanda };