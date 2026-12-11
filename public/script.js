const form = document.getElementById('bmi-form');

form.addEventListener('submit', (event) => {
    const weight = document.getElementById('weight').value.trim();
    const height = document.getElementById('height').value.trim();
    const errorMessage = document.getElementById('client-error');

    const weightNum = Number(weight);
    const heightNum = Number(height);

    if (
        weight === '' ||
        height === '' ||
        !Number.isFinite(weightNum) ||
        !Number.isFinite(heightNum) ||
        weightNum <= 0 ||
        heightNum <= 0
    ) {
        event.preventDefault();

        errorMessage.textContent =
            'Please enter valid positive numbers for weight and height.';
    } else {
        errorMessage.textContent = '';
    }
});