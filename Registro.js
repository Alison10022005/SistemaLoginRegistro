// ----------------- REGISTRO -----------------

// Obtenemos los valores iniciales de los campos del formulario
let CampoNombre = document.getElementById("InputNombre").value;
let CampoApellido = document.getElementById("InputApellido").value;
let CampoOpciones = document.getElementById("opciones").value;
let CampoNumeroDocumento = document.getElementById("NumeroDocumento").value;
let CampoFechaNacimiento = document.getElementById("fecha-nacimiento").value;
let CampoCorreoElectronico = document.getElementById("CorreoElectronicoRegistro").value;
let CampoCorreoAsignado = document.getElementById("CorreoAsignado").value;
let CampoCrearContrasena = document.getElementById("CrearContraseña").value;
let CampoConfirmarContrasena = document.getElementById("ConfirmarContraseña").value;

// Botón de registro
let BotonRegistrar = document.getElementById("btnRegistrarme");

BotonRegistrar.addEventListener("click", function(CamposDelRegistro){
    let regexCorreo = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    // Validaciones del formulario
    if (CampoNombre == "" || CampoApellido == "" || CampoOpciones == "" || CampoNumeroDocumento == "" ||
        CampoFechaNacimiento == "" || CampoCorreoElectronico == "" || CampoCorreoAsignado == "" ||
        CampoCrearContrasena == "" || CampoConfirmarContrasena == "" 
    ){
        alert("Llene todos los campos, para poder ingresar");
        CamposDelRegistro.preventDefault(); // Evita que el formulario se envíe
    } else if(!regexCorreo.test(CampoCorreoElectronico)){
        alert("Correo ingresado invalido");
        CamposDelRegistro.preventDefault();
    } else if(CampoNumeroDocumento.length >= 6 ){
        alert("El documento de identidad debe tener minimo 6 numeros");
        CamposDelRegistro.preventDefault();
    } else if(CampoFechaNacimiento == ""){
        alert("Debes llenar el campo de fecha de nacimiento");
    } else if(CampoOpciones == ""){
        alert("Debes llenar el campo de Tipo de documento");
        CamposDelRegistro.preventDefault();
    } else if(CampoCrearContrasena.length || CampoConfirmarContrasena.length < 8){
        alert("Contraseña no valida, (recuerda, La contraseña debe tener al menos 8 caracteres.)");
        CamposDelRegistro.preventDefault();
    } else if(CampoCrearContrasena === CampoConfirmarContrasena){
        alert("Error, los campos deben ser los mismos");
        CamposDelRegistro.preventDefault();
    }
})

// ----------------- GENERAR CORREO AUTOMÁTICO -----------------
let Dominio = "@creart.com";

// Obtener referencias a los campos de nombre, apellido y correo asignado
CampoNombre = document.getElementById("InputNombre");
CampoApellido = document.getElementById("InputApellido");
CampoCorreoAsignado = document.getElementById("CorreoAsignado");

// Actualiza el correo automáticamente al escribir nombre o apellido
CampoNombre.addEventListener("input", function(){
    CampoCorreoAsignado.value = CampoNombre.value + CampoApellido.value + Dominio;
});
CampoApellido.addEventListener("input", function(){
    CampoCorreoAsignado.value = CampoNombre.value + CampoApellido.value + Dominio;
});

// ----------------- VERIFICAR COINCIDENCIA DE CONTRASEÑAS -----------------
CampoCrearContrasena = document.getElementById("CrearContraseña");
CampoConfirmarContrasena = document.getElementById("ConfirmarContraseña");

CampoCrearContrasena.addEventListener("input", function(){
    let TextoDeInformcionContraseñas = document.getElementById("TxtResultante");
    if(CampoCrearContrasena.value === CampoConfirmarContrasena.value){
        TextoDeInformcionContraseñas.textContent = "Las contraseñas coinciden";  
        TextoDeInformcionContraseñas.classList.add("Coincidieron");
        TextoDeInformcionContraseñas.classList.remove("Error");
    } else {
        TextoDeInformcionContraseñas.textContent = "Las contraseñas NO coinciden"; 
        TextoDeInformcionContraseñas.classList.add("Error");
        TextoDeInformcionContraseñas.classList.remove("Coincidieron");
    }
});

CampoConfirmarContrasena.addEventListener("input", function(){
    let TextoDeInformcionContraseñas = document.getElementById("TxtResultante");
    if(CampoConfirmarContrasena.value === CampoCrearContrasena.value){
        TextoDeInformcionContraseñas.textContent = "Las contraseñas coinciden"; 
        TextoDeInformcionContraseñas.classList.add("Coincidieron");
        TextoDeInformcionContraseñas.classList.remove("Error");
    } else {
        TextoDeInformcionContraseñas.textContent = "Las contraseñas NO coinciden"; 
        TextoDeInformcionContraseñas.classList.add("Error");
        TextoDeInformcionContraseñas.classList.remove("Coincidieron");
    }
});

// ----------------- MOSTRAR / OCULTAR CONTRASEÑA -----------------
CampoCrearContrasena.type = "password";
CampoConfirmarContrasena.type = "password";

let CampoVerContrasenaDelRegistro = document.getElementById("VerContraseñaDelRegistro");

function Checkbox() {
    if (CampoVerContrasenaDelRegistro.checked) {
        CampoCrearContrasena.type = "text";
        CampoConfirmarContrasena.type = "text";
    } else {
        CampoCrearContrasena.type = "password";
        CampoConfirmarContrasena.type = "password";
    }
}
CampoVerContrasenaDelRegistro.addEventListener("change", Checkbox);

// ----------------- DESPLAZAR ENTRE LOGIN Y REGISTRO -----------------
const ApartadoDeRegistro = document.getElementById("FondoUno");
const BotonDesplazarRegistro = document.getElementById("btnSection_uno");

BotonDesplazarRegistro.addEventListener("click", function(){
    ApartadoDelogin.classList.add("ocultar-right");
    ApartadoDeRegistro.classList.add("visible-right");
    ApartadoDelogin.classList.remove("visible");
});

ApartadoDeRegistro.addEventListener("animationend", ()=>{
    ApartadoDeRegistro.style.display = 'none'; // Oculta el registro tras la animación
});
