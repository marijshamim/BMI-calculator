function calculateBMI() {
  let weight = parseFloat(document.getElementById("weight").value);
  let height = parseFloat(document.getElementById("height").value);
  let error = document.getElementById("error");
  let result = document.getElementById("result");

  error.textContent = "";
  result.textContent = "";

  if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
    error.textContent = " Please enter valid values.";
    return;
  }
}
