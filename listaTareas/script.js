const formulario = document.getElementById("formulario");
const input = document.getElementById("tarea");

const pendientes = document.getElementById("pendientes"); //<ul id="pendientes"></ul>
const realizadas = document.getElementById("realizadas"); //<ul ud="realizadas"></ul>

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  console.log("Presiono el boton agregar");

  const texto = input.value.trim();

  if (texto === "") {
    alert("Debes escribir una tarea!!!");
    return;
  }

  const li = document.createElement("li");
  const checkbox = document.createElement("input");
  const span = document.createElement("span");
  const boton = document.createElement("button");

  checkbox.type = "checkbox";
  span.textContent = texto;

  boton.textContent = "Eliminar";
  boton.classList.add("eliminar");

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(boton);

  pendientes.appendChild(li);

  checkbox.addEventListener("change", function () {
    if (checkbox.checked) {
      li.classList.add("realizada");
      realizadas.appendChild(li);
    } else {
      li.classList.remove("realizada");
      pendientes.appendChild(li);
    }
    actualizarContadores();
  });

  boton.addEventListener("click", function () {
    li.remove();
    actualizarContadores();
  });

  input.value = "";
  input.focus();
  actualizarContadores();
});

function actualizarContadores() {
  const cantidadPendientes = document.querySelectorAll("#pendientes li").length;
  const cantidadRealizadas = document.querySelectorAll("#realizadas li").length;

  document.getElementById("totalPendientes").textContent = cantidadPendientes;
  document.getElementById("totalRealizadas").textContent = cantidadRealizadas;
}
