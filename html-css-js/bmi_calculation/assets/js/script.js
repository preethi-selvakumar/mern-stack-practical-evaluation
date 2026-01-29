function calculateBMI() {
    const weight = parseFloat(document.getElementById('weight').value);
    const heightCm = parseFloat(document.getElementById('height').value);
    const resultBox = document.getElementById('result-box');
    const bmiText = document.getElementById('bmi-value');
    const categoryText = document.getElementById('bmi-category');

    // Basic Validation
    if (isNaN(weight) || isNaN(heightCm) || weight <= 0 || heightCm <= 0) {
        alert("Please enter valid height and weight!");
        return;
    }

    // BMI Formula: weight (kg) / [height (m)]^2
    const heightM = heightCm / 100;
    const bmi = (weight / (heightM * heightM)).toFixed(1);

    bmiText.innerText = bmi;

    // Reset categories classes
    resultBox.className = "result-area";

    // Logic for Categories
    if (bmi < 18.5) {
        categoryText.innerText = "Underweight";
        resultBox.classList.add('underweight');
    } else if (bmi >= 18.5 && bmi <= 24.9) {
        categoryText.innerText = "Normal Weight";
        resultBox.classList.add('normal');
    } else {
        categoryText.innerText = "Overweight";
        resultBox.classList.add('overweight');
    }
}

function resetForm() {
    document.getElementById('weight').value = "";
    document.getElementById('height').value = "";
    document.getElementById('bmi-value').innerText = "00.0";
    document.getElementById('bmi-category').innerText = "Enter values to see result";
    document.getElementById('result-box').className = "result-area";
}