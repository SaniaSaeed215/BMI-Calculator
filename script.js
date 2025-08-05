function calculateBMI(weight, height) {
  return weight / (height * height);
}

function showBMI() {
  let weight = document.getElementById("weight").value;
  let height = document.getElementById("height").value;

  if (weight === "" || height === "") {
    document.getElementById("bmiResult").innerText = "Please enter both values.";
    return;
  }

  let bmi = calculateBMI(weight, height);
  document.getElementById("bmiResult").innerText = "Your BMI is: " + bmi.toFixed(2);
}
