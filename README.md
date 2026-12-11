# BMI Calculator

## Student Information

- **Name:** Anuar Amangeldyyev
- **Group:** SE-2510

### Step 1

Created a new node.js project and installed express.js:

npm init -y   
npm install express

### Step 2

Organized the project into a structure where initial files of npm, as well as README.md and server.js are in the main directory, while the project's frontend is in public folder - html, css and js

Each file has a responsibility:

- `server.js` - handles the server, routes, input validation, and BMI calculation
- `index.html` - contains the calculator interface and input form
- `style.css` - controls the visual appearance and responsive layout
- `script.js` - performs client-side input validation
- `package.json` - contains project information and dependencies

### Step 3

Configured the server to listen on port 3000

```
const express = require('express');
const app = express();
```

### Step 4

Added middleware to parse incoming form data:

```
app.use(express.urlencoded({ extended: true }));
```

This allows the application to access submitted form values through `req.body`

### Step 5

Created a form with two input fields

- Weight (kg)
- Height (m)

The form uses the POST method and sends data to `/calculate-bmi`

### Step 6

Implemented two Express routes:

- `GET /` — displays the main calculator page
- `POST /calculate-bmi` — receives form data, validates the input, calculates BMI, and returns the result

### Step 7

The application checks that:

- Both fields contain values
- Both values are valid finite numbers
- Both are greater than zero

Invalid input produces an error message instead of performing the calculation

### Step 8

Implemented the BMI formula:

```
BMI = Weight / Height^2
```

The result is rounded to two decimal places for display

### Step 9

Added conditional statements to determine the BMI category:

```
Below 18.5 -> Underweight
18.5 – below 25 -> Normal weight
25 – below 30 -> Overweight
30 and above -> Obese
```

Each category has a different visual style.

### Step 10

Created a dark-themed interface using CSS

- Dark background and input fields
- Styled buttons and form elements
- Different colors for BMI categories


## Screenshots:

### 1. Create a new Node.js project:
I think terminal somehow deleted that part. Weird...

### 2. Create an Express Server:
![](screenshots/2.png)

### 3. Middleware & Request Parsing:
![](screenshots/3.png)

### 4. Create the BMI Calculator Endpoint:
![](screenshots/4.png)

### 5. Return the BMI Result:
![](screenshots/5.png)

### 6. Enhance User Interface:
#### HTML:
![](screenshots/html.png)

#### CSS:
![](screenshots/css.png)

#### JS:
![](screenshots/js.png)

### Final version:
![](screenshots/final.png)