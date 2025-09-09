// ================= LOGIN =================

// Elementos para mostrar u ocultar la contraseña
let Contraseña = document.getElementById("InputContrasena");
let VerContraseña = document.getElementById("show-password");

// Por defecto, la contraseña se oculta
Contraseña.type = "password";

// Función para alternar entre mostrar y ocultar contraseña
function Checkbox() {
  if (VerContraseña.checked) {
    Contraseña.type = "text"; // Mostrar contraseña
  } else {
    Contraseña.type = "password"; // Ocultar contraseña
  }
}

// Asociar la función al evento 'change' del checkbox
VerContraseña.addEventListener("change", Checkbox);

// ================= VALIDACIÓN DEL LOGIN =================

// Botón de ingresar
let BotonIngresar = document.getElementById("btn_login");

// Evento al hacer click en "Ingresar"
BotonIngresar.addEventListener("click", function (CamposDelLogin) {
  let CamposUsuario = document.getElementById("InputUsuario").value;
  let CampoContraseña = document.getElementById("InputContrasena").value;

  // Expresión regular para validar formato de correo electrónico
  let regexCorreo = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  // Validaciones
  if (CamposUsuario == "" || CampoContraseña == "") {
    alert("Llene todos los campos, para poder ingresar");
    CamposDelLogin.preventDefault(); // Evita que se envíe el formulario
  } else if (!regexCorreo.test(CamposUsuario)) {
    alert("Correo electrónico no válido");
    CamposDelLogin.preventDefault();
  } else if (CampoContraseña.length < 8) {
    alert("Contraseña no válida, debe tener al menos 8 caracteres.");
    CamposDelLogin.preventDefault();
  } else {
    // Redirigir al dashboard si todo es correcto
    window.location.href = "./dashboard/Dashboard.html";
  }
});

// ================= ANIMACIÓN LOGIN ↔ REGISTRO =================

// Elementos para alternar entre login y registro
const ApartadoDelogin = document.getElementById("FondoDos");
const BotonLogin = document.getElementById("btnSectionlogin");

// Al hacer click en "Iniciar sesión" en registro
BotonLogin.addEventListener("click", function(){
  ApartadoDeRegistro.classList.add("ocultar-left"); // Oculta registro
  ApartadoDelogin.classList.add("visible-left");    // Muestra login
  ApartadoDeRegistro.classList.remove("visible");   // Quita clase visible
});

// Después de la animación, ocultar el login
ApartadoDelogin.addEventListener("animationend", () => {
  ApartadoDelogin.style.display = 'none';
});
