const computeBtn = document.querySelector('.btn');

const resultEl = document.getElementById('bmi-result');

const weightConditionEl = document.getElementById('weight-condition')

computeBtn.addEventListener('click', calculateBMI);

function calculateBMI() {
  resultEl.value = '';
  weightConditionEl.innerText = '';

  const heightValue = document.getElementById('height').value / 100;

  const weightValue = document.getElementById('weight').value;

  if (!heightValue) {
    return;
  }
  const bmiValue = (weightValue / (heightValue * heightValue)).toFixed(2);

  resultEl.value = bmiValue;

  if (bmiValue < 18.5) {

    weightConditionEl.innerText = "Under weight";

  } else if (bmiValue >= 18.5 && bmiValue <= 24.9) {

    weightConditionEl.innerText = "Normal weight";

  } else if (bmiValue >= 25 && bmiValue <= 29.9) {

    weightConditionEl.innerText = "Overweight";
  
  } else if (bmiValue >= 30) {

    weightConditionEl.innerText = "Obesity";
  };

}