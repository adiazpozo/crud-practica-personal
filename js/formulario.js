const estadosFormulario = { CREANDO: "CREANDO", EDITANDO: "EDITANDO" };

const elementosHtml = {
    nombre: null,
    municipio: null,
    fechaInicio: null,
    descripcion: null
};

const datosFormulario = {

    estadoActual: estadosFormulario.CREANDO,
    id: null,

};

//ELEMENTOS HTML
function inicializarElementosHtml() {

    elementosHtml.nombre = document.getElementById("nombre");;
    elementosHtml.municipio = document.getElementById("municipio");
    elementosHtml.fechaInicio = document.getElementById("fechaInicio");
    elementosHtml.descripcion = document.getElementById("descripcion");

}

function obtenerDatosDelFormularioHtml() {

    console.log("obtenerDatosDelFormularioHtml: Pasando datos del formulario desde formulario.js");
    
    return elementosHtml;  
}

function implantarDatosAlFormularioHtml(banda) {

    elementosHtml.nombre.value = banda.nombre;
    elementosHtml.municipio.value = banda.municipio;
    elementosHtml.fechaInicio.value = banda.fechaInicio;
    elementosHtml.descripcion.value = banda.descripcion;

}

function limpiarFormularioHtml() {
    elementosHtml.nombre.value = '';
    elementosHtml.municipio.value = '';
    elementosHtml.fechaInicio.value = '';
    elementosHtml.descripcion.value = '';
}


//MODO EDICION
function entrarModoEdicion(id) { datosFormulario.estadoActual = estadosFormulario.EDITANDO, datosFormulario.id = id };

function salirModoEdicion() { datosFormulario.estadoActual = estadosFormulario.CREANDO, datosFormulario.id = null };

export { datosFormulario, estadosFormulario, inicializarElementosHtml, implantarDatosAlFormularioHtml, entrarModoEdicion, salirModoEdicion, obtenerDatosDelFormularioHtml, limpiarFormularioHtml };