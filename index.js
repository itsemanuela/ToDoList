const testo = document.getElementById("testoinput");
const lista = document.getElementById("testolista");
const form = document.querySelector("form");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const newelement = document.createElement("li");
  newelement.innerText = testo.value;
  lista.appendChild(newelement);
  lista.classList.add("classejs");
  testo.value = "";

  const check1 = document.createElement("input");
  check1.type = "checkbox";
  lista.appendChild(check1);

  check1.addEventListener("click", function () {
    if (check1.checked) {
      newelement.classList.add("classul");
    } else {
      newelement.classList.remove("classul");
    }
  });

  const deletebutton = document.createElement("button");
  deletebutton.classList.add("deleteb");
  deletebutton.innerHTML = `<i class="fas fa-trash-alt"></i> `;
  deletebutton.addEventListener("click", function () {
    newelement.remove();
  });
});
