const formulario = document.getElementById("FMontserrat");

formulario.addEventListener("submit", function(event){
    event.preventDefault();
    
    const nombre = document.getElementById("nombre").value;
    const apellidos = document.getElementById("apellidos").value;
    const correo = document.getElementById("correo").value;
    const asunto = document.getElementById("asunto").value;
    const mensaje = document.getElementById("mensaje").value;

    if(nombre.length < 3){
        alert("El nombre debe tener al menos 3 caracteres");
        return;
    }
    if(apellidos.length < 15){
        alert("Los apellidos debe tener al menos 15 caracteres");
        return;
    }
    if(!correo.includes("@") || !correo.includes(".")){
        alert("El correo no es válido");
        return;
    }
    if(asunto === ""){
        alert("El asunto no puede estar vacío");
        return;
    }
    if(mensaje.length < 40){
        alert("El mensaje debe tener al menos 40 carateres");
        return;
    }
    alert("Formulario enviado correctamente");
    formulario.submit();
});