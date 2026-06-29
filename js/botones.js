const btnGuardar = document.getElementById("btnGuardar");

function eventoClickBotonFormulario(modo){
    console.log("EventoClickBotonFormulario: Se detectó el listener");
    btnGuardar.addEventListener("click", ()=>{ 
        console.log("EventoClickBotonFormulario: Se detecto click"), 
        modo();
    });
}

export{ eventoClickBotonFormulario };