function showError(id) {
  const input = document.querySelector(id);
  input.classList.add("error");
}

function removeError(id) {
  const input = document.querySelector(id);
  input.classList.remove("error"); // Corregido: cambiado de add a remove
}

function checkQuantity() {
  const input = document.querySelector("#quantity");
  return (input.value > 0);
}

function checkColor() {
  const input = document.querySelector("#color");
  return (input.value !== "--");
}

function checkState() {
  const input = document.querySelector("#state");
  return (input.value.length == 2);
}

function checkForm() {
  if (!checkQuantity()) {
    showError("#quantity");
  } else {
    removeError("#quantity");
  }
  if (!checkColor()) {
    showError("#color");
  } else {
    removeError("#color");
  }
  if (!checkState()) {
    showError("#state");
  } else {
    removeError("#state");
  }
  if (checkQuantity() && checkColor() && checkState()) {
    document.querySelector("#status").classList.remove("hidden");
  }
}