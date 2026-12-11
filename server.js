const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

function sendPage(res, resultHtml = '') {
    const filePath = path.join(__dirname, 'public', 'index.html');
    const html = fs.readFileSync(filePath, 'utf8');

    res.send(html.replace('<!-- RESULT -->', resultHtml));
}

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.post('/calculate-bmi', (req, res) => {
    const { weight, height } = req.body;

    if (
        typeof weight !== 'string' ||
        typeof height !== 'string' ||
        weight.trim() === '' ||
        height.trim() === ''
    ) {
        return sendPage(res,
            '<p class="result error">Please enter both weight and height.</p>'
        );
    }

    const weightNum = Number(weight);
    const heightNum = Number(height);

    if (
        !Number.isFinite(weightNum) ||
        !Number.isFinite(heightNum) ||
        weightNum <= 0 ||
        heightNum <= 0
    ) {
        return sendPage(res,
            '<p class="result error">Please enter valid positive numbers.</p>'
        );
    }

    const bmi = weightNum / (heightNum ** 2);

    let category;
    let categoryClass;

    if (bmi < 18.5) {
        category = 'Underweight';
        categoryClass = 'underweight';
    } else if (bmi < 25) {
        category = 'Normal weight';
        categoryClass = 'normal';
    } else if (bmi < 30) {
        category = 'Overweight';
        categoryClass = 'overweight';
    } else {
        category = 'Obese';
        categoryClass = 'obese';
    }

    const resultHtml = `
        <section class="result ${categoryClass}">
            <h2>Your BMI: ${bmi.toFixed(2)}</h2>
            <p>Category: <strong>${category}</strong></p>
        </section>
    `;

    sendPage(res, resultHtml);
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});