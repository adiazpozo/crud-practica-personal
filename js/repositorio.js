let bandas;  //objetos
let contadorIdBandas; //entero

//Actualizar las referencias del LocalStorage.
function actualizarReferenciaArregloBandas() {

    console.log("actualizarReferenciaArregloBandas: Iniciando función para actualizar Arreglo de bandas que referencia al localStorage.");

    //obtener datos del localStorage
    const objetos = localStorage.getItem("bandas");

    //lleno mi arreglo de objetos
    bandas = objetos ? JSON.parse(objetos) : [];

    console.log("actializarReferenciaArregloBandas: Variable de referencia a los objetos del localStorgare actualizada: ",bandas);



}
function actualizarReferenciaContadorIds() {
    console.log("actualizarReferenciaContadorIds: Iniciando función para actualizar generador de ids de bandas que referencia al localStorage.");
    //obtener datos del localstorage
    const ids = localStorage.getItem("idsBandas");

    //lleno mi contadorde ids 
    contadorIdBandas = ids ? Number(ids) : 0;

    console.log("actualizarReferenciaContadorIds: Variable de referencia actualizado: ",contadorIdBandas);

}
function actualziarReferenciasDelRepositorio() {

    console.log("actualizarReferenciasDelRepositorio: Iniciando función para actualizar datos de que referencian al local Storage");

    actualizarReferenciaArregloBandas();
    actualizarReferenciaContadorIds();

}


//guardamos una banda en nuestro array y actualizamos nuestro localStorage.
function guardarBanda(banda) { 

    console.log("guardarBanda: entrando a función para guardar banda desde repositorio.js")
    
    //Agregamos banda al arreglo de bandas, 
    bandas.push(banda);

    console.log("guardarBanda: Nueva banda agregada: ", banda);

    //Actualizamos Local Storage
    localStorage.setItem("bandas", JSON.stringify(bandas));

    console.log("guardarBanda: localStorage actualizado.");

}

//Elimina una banda y actualiza nuestro localStorage.
function eliminarBanda(indice) {
    
    //Elimino el objeto mediante el indice que pasé por parametro.
    bandas.splice(indice, 1);

    //Agrego arreglo de bandas actualizado al localStorage.
    localStorage.setItem("bandas", JSON.stringify(bandas));


}

function reemplazarObjetoEnArray(idArrayObjetivo, objetoActualizado){

    //1.-reemplazar objeto en array.
    bandas[idArrayObjetivo] = objetoActualizado;

    //2.-actualizar localStorage
    localStorage.setItem("bandas", JSON.stringify(bandas));

}

//Aumenta la referencia de nuestros Ids y actualiza nuestro LocalStorage.
function aumentarId() { 

    console.log("aumentarId: ejecutando función para aumentar la variable que hace referencia al LocalStorage y tambien el LocalStorage desde repositorio.js");
    //Aumenta referencia al Id

    console.log("aumentarId: referencia Id antes de aumentarlo:  "+ contadorIdBandas);
    contadorIdBandas++;
    console.log("aumentarId: referencia Id despues de aumentarlo:  "+ contadorIdBandas);

    //Actualiza localStorage sobre Id
    localStorage.setItem("idsBandas", JSON.stringify(contadorIdBandas));
    console.log("aumentarId: localStorage actualizado.");
}


//getters de nuestrar referencias.
function obtenerReferenciaArregloBandas(){

    return bandas;

}
function obtenerReferenciaContadorDeIds(){

    console.log("ObtenerReferenciaContadorDeIds: Pasando referencia desde repositorio.");

    return contadorIdBandas;

}

export { 
    obtenerReferenciaContadorDeIds, 
    obtenerReferenciaArregloBandas, 
    aumentarId, 
    reemplazarObjetoEnArray,
    eliminarBanda,
    guardarBanda,
    actualziarReferenciasDelRepositorio, 
    actualizarReferenciaContadorIds, 
    actualizarReferenciaArregloBandas };