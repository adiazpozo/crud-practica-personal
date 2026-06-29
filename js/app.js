import * as formulario from './formulario.js';
import * as tabla from './tabla.js';
import * as repositorio from './repositorio.js';
import * as botones from './botones.js';
import * as banda from "./entidades/banda.js";


inicializarApp();


function inicializarApp() {

    console.log("inicializarApp: Inicializando aplicación...");

    //1.-Inicializar formulario del DOM.
    formulario.inicializarElementosHtml();

    console.log("inicializarApp: Elementos HTML inicializados desde formulario");

    //2.-Actualizar datos de las referencias que apuntan a mi localStorage.
    repositorio.actualziarReferenciasDelRepositorio();

    console.log("inicializarApp: referencias del localStorage inicializados desde repositorio. ");

    //3.-Renderizar tablas.
    const bandas = repositorio.obtenerReferenciaArregloBandas();
    tabla.renderizarTabla(bandas, eliminarBanda, cambiarEstadoFormulario);

    console.log("inicializarApp: Tabla renderizada desde tabla.");

    //4.-Registro eventos.
    botones.eventoClickBotonFormulario(switchModoBoton);

    console.log("inicializarApp: Boton y Evento inicializados desde botones");

}

function switchModoBoton() {

    if (formulario.datosFormulario.estadoActual === formulario.estadosFormulario.CREANDO) {

        return crearBanda();

    }

    return editarBanda();
}

function crearBanda() {

    console.log("crearBanda: empezando proceso para crear banda...");

    //Falta validación.

    console.log("crearBanda: datos validados.");

    repositorio.aumentarId();

    console.log("crearBanda: Id actualizado desde repositorio.");

    let idNuevo = repositorio.obtenerReferenciaContadorDeIds();

    console.log("crearBanda: referencia obtenida desde repositorio: ", idNuevo);

    let datosDelFormulario = formulario.obtenerDatosDelFormularioHtml();

    console.log("creadBanda: datos del formulario obtenidos.");

    let bandaNueva = banda.obtenerBanda(idNuevo, datosDelFormulario);

    console.log("crearBanda: banda creada. ");

    repositorio.guardarBanda(bandaNueva);

    console.log("crearBanda: banda nueva agregada a reposotior.js");

    let arreglo = repositorio.obtenerReferenciaArregloBandas();

    tabla.renderizarTabla(arreglo, eliminarBanda, cambiarEstadoFormulario);

    console.log("crearBanda: tabla renderizada ")

    formulario.limpiarFormularioHtml();


}

function editarBanda() {

    const arreglo = repositorio.obtenerReferenciaArregloBandas();

    const idObjetivo = formulario.datosFormulario.id;

    for (let i = 0; i < arreglo.length; i++) {

        if (arreglo[i].id === idObjetivo) {

            const indiceReferenciaArray = i;

            const refFormulario = formulario.obtenerDatosDelFormularioHtml();

            const objetoActualizado = banda.obtenerBanda(idObjetivo, refFormulario);

            repositorio.reemplazarObjetoEnArray(indiceReferenciaArray, objetoActualizado);

            break;
        }

    }

    tabla.renderizarTabla(arreglo, eliminarBanda, cambiarEstadoFormulario);

    formulario.salirModoEdicion();

    formulario.limpiarFormularioHtml();

}



function cambiarEstadoFormulario(idObjetivo, Objeto) {

    formulario.entrarModoEdicion(idObjetivo);

    formulario.implantarDatosAlFormularioHtml(Objeto);

}

function eliminarBanda(idObjetivo) {

    const bandas = repositorio.obtenerReferenciaArregloBandas();

    for (let i = 0; i < bandas.length; i++) {

        if (bandas[i].id === idObjetivo) {

            const indiceReferenciaArray = i;

            repositorio.eliminarBanda(indiceReferenciaArray);

            break;

        }

    }

    const refArregloBandas = repositorio.obtenerReferenciaArregloBandas();

    tabla.renderizarTabla(refArregloBandas, eliminarBanda, cambiarEstadoFormulario);

}

function validarDatos() {

    return false;
}

