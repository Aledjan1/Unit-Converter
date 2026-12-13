# Unit Converter

A responsive unit converter built with HTML, CSS, and Vanilla JavaScript. The application allows users to convert values between different units of length, weight, and volume using a reusable conversion system.

## Features

- Three measurement categories: Length, Weight, and Volume
- Support for 11 units of measurement
- Dynamic unit selection based on the selected category
- Swap functionality to reverse conversion units
- Input validation and error handling
- Conversion results with up to eight decimal places
- Detailed conversion equation and conversion rate
- Automatic clearing of outdated results
- Reset functionality
- Responsive design with a dark theme and gold accents

## Supported Units

| Length | Weight | Volume |
|---|---|---|
| Millimetres (mm) | Milligrams (mg) | Millilitres (ml) |
| Centimetres (cm) | Grams (g) | Decilitres (dl) |
| Metres (m) | Kilograms (kg) | Litres (l) |
| Kilometres (km) | Tonnes (t) | |

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript

## How It Works

The application uses a base unit for each measurement category and a universal conversion formula:

**Result = (Value × From Factor) / To Factor**

This approach eliminates the need for separate conversion functions for every possible combination of units.

## JavaScript Concepts Practised

- Reusable functions
- Function parameters and return values
- Nested function calls
- Switch statements
- Conditional logic
- DOM manipulation
- Event handling (`click`, `input`, `change`)
- Input validation
- Number formatting
- Temporary variables
- Local and global scope

## Project Structure

- `index.html` — Application structure
- `index.css` — Styling and responsive layout
- `index.js` — Conversion logic and user interactions

## Testing

All 21 manual test cases passed, covering conversion accuracy for the tested values, input validation, category switching, unit swapping, result clearing, and reset functionality.

## Learning Objective

The main objective of this project was to practise function reusability, reduce code duplication, and separate calculation logic from user interface interactions.

## Project Status

Completed — Day 24 of my JavaScript learning journey.

## Author

Aledjan — Aspiring Frontend Developer

## Live Demo

https://aledjan1.github.io/Unit-Converter/
