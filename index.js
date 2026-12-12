const lengthBtn = document.querySelector("#length-btn");
const weightBtn = document.querySelector("#weight-btn");
const volumeBtn = document.querySelector("#volume-btn");
const valueInput = document.querySelector("#value-input");
const errorMessage = document.querySelector("#error-message");
const fromUnit = document.querySelector("#from-unit");
const swapBtn = document.querySelector("#swap-btn");
const toUnit = document.querySelector("#to-unit");
const convertBtn = document.querySelector("#convert-btn");
const resultBox = document.querySelector("#result");
const conversionEquation = document.querySelector("#conversion-equation");
const conversionRate = document.querySelector("#conversion-rate");
const resetBtn = document.querySelector("#reset-btn");

let selectedCategory = "length";

function selectCategory(button, category) {
    lengthBtn.classList.remove("active");
    weightBtn.classList.remove("active");
    volumeBtn.classList.remove("active");

    button.classList.add("active");
    selectedCategory = category;
     updateUnits();
}
lengthBtn.addEventListener("click", function() {
    selectCategory(lengthBtn, "length");
});

weightBtn.addEventListener("click", function() {
    selectCategory(weightBtn, "weight");
});

volumeBtn.addEventListener("click", function() {
    selectCategory(volumeBtn, "volume");
});

function updateUnits() {
    if (selectedCategory === "length") {
        const options = `
            <option value="mm">Millimetres</option>
            <option value="cm">Centimetres</option>
            <option value="m">Metres</option>
            <option value="km">Kilometres</option>
        `;
        fromUnit.innerHTML = options;
        toUnit.innerHTML = options;

        fromUnit.value = "mm";
        toUnit.value = "cm";
    } else if (selectedCategory === "weight") {
        const options = `
            <option value="mg">Milligrams</option>
            <option value="g">Grams</option>
            <option value="kg">Kilograms</option>
            <option value="t">Tonnes</option>
        `;
        fromUnit.innerHTML = options;
        toUnit.innerHTML = options;

        fromUnit.value = "mg";
        toUnit.value = "g";
    } else if (selectedCategory === "volume") {
        const options = `
            <option value="ml">Millilitres</option>
            <option value="dl">Decilitres</option>
            <option value="l">Litres</option>
        `;

        fromUnit.innerHTML = options;
        toUnit.innerHTML = options;

        fromUnit.value = "ml";
        toUnit.value = "dl";
    }
}