import * as yup from "https://cdn.jsdelivr.net/npm/yup@1.7.1/+esm";

const formulario = document.getElementById("formulario");
const campos = formulario.querySelectorAll("input");
const resultado = document.getElementById("resultado");

const expresiones = {
  nombre: /^[\p{L} ]+$/u,
  correo: /^[^\s@]+@[^\s@]+\.[^s@]+$/,
  telefono: /^09\d{8}$/,
  password: /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)\S{8,}$/,
};

const esquema = yup.object({
  nombre: yup
    .string()
    .trim()
    .required("El nombre es obligatorio")
    .min(3, "Ingrese mínimo 3 caracteres")
    .matches(expresiones.nombre, {
      message: "Solo se permiten letras y espacios",
      excludeEmptyString: true,
    }),

  correo: yup
    .string()
    .trim()
    .required("El correo es obligatorio")
    .matches(expresiones.correo, {
      message: "Ingrese un correo electr+onico válido",
      excludeEmptyString: true,
    }),

  telefono: yup
    .string()
    .trim()
    .required("El teléfono es obligatorio.")
    .matches(expresiones.telefono, {
      message: "Ingrse 10 dígitos comenzando con 09",
      excludeEmptyString: true,
    }),

  password: yup
    .string()
    .required("La contraseña es obligatoria")
    .matches(expresiones.password, {
      message:
        "Mínimo 8 caracteres, mayúsculas, minúsculas, número y sin espacios",
      excludeEmptyString: true,
    }),
});

function obtenerDatos() {
  return {
    nombre: document.getElementById("nombre").value,
    correo: document.getElementById("correo").value,
    telefono: document.getElementById("telefono").value,
    password: document.getElementById("password").value,
  };
}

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
  const datos = obtenerDatos();

  try {
    esquema.validateSyncAt(campo.name, datos);
    mostrarEstado(campo, "");
    return true;
  } catch (error) {
    if (!(error instanceof yup.ValidationError)) {
      throw error;
    }
    mostrarEstado(campo, error.message);

    return false;
  }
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

  const datos = obtenerDatos();

  try {
    esquema.validateSyncAt(datos, {
      abortEarly: false,
    });

    campos.forEach(function (campo) {
      mostrarEstado(campo, "");
    });

    resultado.textContent = "Formulario validado correctamente.";

    resultado.className = "exito";
  } catch (error) {
    if (!(error instanceof yup.ValidationError)) {
      throw error;
    }

    const errores = {};

    error.inner.forEach(function (detalle) {
      if (!errores[detalle.path]) {
        errores[detalle.path] = detalle.message;
      }
    });

    campos.forEach(function (campo) {
      mostrarEstado(campo, errores[campo.name] || "");
    });

    resultado.textContent = "Corrija los campos incorrectos.";

    resultado.className = "fallo";

    formulario.querySelector(".invalido")?.focus();
  }
});
