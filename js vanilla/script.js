const formulario = document.getElementById("formulario");
const campos = formulario.querySelectorAll("input");
const resultado = document.getElementById("resultado");

const expresiones = {
  nombre: /^[\p{L} ]+$/u,
  correo: /^[^\s@]+@[^\s@]+\.[^s@]+$/,
  telefono: /^09\d{8}$/,
  password: /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)\S{8,}$/,
};

function mostrarEstado(campo, error) {
  const mensaje = document.getElementById("error-" + campo.id);

  if (error) {
    campo.classList.remove("valido");
    campo.classList.add("invalido");

    mensaje.textContent = error;
    mensaje.className = "mensaje error";

    campo.setAttribute("aria-invalid", true);
  } else {
    campo.classList.remove("invalido");
    campo.classList.add("valido");

    mensaje.textContent = "Campo válido";
    mensaje.className = "mensaje correcto";

    campo.setAttribute("aria-invalid", false);
  }
}

function validarCampo(campo) {
  const valor = campo.id === "password" ? campo.value : campo.value.trim();

  let error = "";

  switch (campo.id) {
    case "nombre":
      if (valor === "") {
        error = "El nombre es obligatorio";
      } else if (valor.length < 3) {
        error = "Ingrese mínimo 3 caracteres";
      } else if (!expresiones.nombre.test(valor)) {
        error = "Solo se permiten letras y espacios";
      }
      break;

    case "correo":
      if (valor === "") {
        error = "El campo es obligatorio";
      } else if (!expresiones.correo.test(valor)) {
        error = "Ingrese un correo electrónico válido";
      }
      break;

    case "telefono":
      if (valor === "") {
        error = "El campo es obligatorio";
      } else if (!expresiones.telefono.test(valor)) {
        error = "Ingrese 10 dígitos comenzando con 09";
      }
      break;

    case "password":
      if (valor === "") {
        error = "El campo es obligatorio";
      } else if (!expresiones.password.test(valor)) {
        error =
          "Mínimo 8 caracteres, mayúsculas, minúsculas, número y sin espacios";
      }
      break;
  }

  mostrarEstado(campo, error);

  return error === "";
}

campos.forEach(function (campo) {
  campo.addEventListener("input", function () {
    resultado.textContent = "";
    validarCampo(campo);
  });

  campo.addEventListener("blur", function () {
    validarCampo(campo);
  });
});

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  let formularioValido = true;
  campos.forEach(function (campo) {
    if (!validarCampo(campo)) {
      formularioValido = false;
    }
  });

  if (formularioValido) {
    resultado.textContent = "¡Formulario validado correctamente!";

    resultado.className = "exito";
  } else {
    resultado.textContent = "Corrija los campos incorrectos";

    resultado.className = "fallo";

    formulario.querySelector(".invalido").focus();
  }
});
