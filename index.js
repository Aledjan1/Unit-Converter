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
  clearResult();
}

lengthBtn.addEventListener("click", function () {
  selectCategory(lengthBtn, "length");
});

weightBtn.addEventListener("click", function () {
  selectCategory(weightBtn, "weight");
});

volumeBtn.addEventListener("click", function () {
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

function swapUnits() {
  const temp = fromUnit.value;
  fromUnit.value = toUnit.value;
  toUnit.value = temp;
  clearResult();
}

swapBtn.addEventListener("click", function () {
  swapUnits();
});

function getConversionFactor(unit) {
  switch (unit) {
    case "mm":
      return 0.001;

    case "cm":
      return 0.01;

    case "m":
      return 1;

    case "km":
      return 1000;

    case "mg":
      return 0.001;

    case "g":
      return 1;

    case "kg":
      return 1000;

    case "t":
      return 1000000;

    case "ml":
      return 0.001;

    case "dl":
      return 0.1;

    case "l":
      return 1;

    default:
      return null;
  }
}

function convertValue(value, from, to) {
  const fromFactor = getConversionFactor(from);
  const toFactor = getConversionFactor(to);
  const result = (value * fromFactor) / toFactor;
  return result;
}

function formatResult(number) {
  return Number(number.toFixed(8));
}

function resetConvert() {
  valueInput.classList.remove("error");
  valueInput.value = "";
  errorMessage.textContent = "";
  selectCategory(lengthBtn, "length");
}

function clearResult() {
  resultBox.textContent = "-";
  conversionEquation.textContent = "Enter a value to convert";
  conversionRate.textContent = "Conversion rate";
}

convertBtn.addEventListener("click", function () {
  const value = Number(valueInput.value);
  valueInput.classList.remove("error");
  errorMessage.textContent = "";

  let isValid = true;
  if (valueInput.value === "" || value < 0 || !Number.isFinite(value)) {
    errorMessage.textContent = "Please enter a valid number.";
    valueInput.classList.add("error");
    isValid = false;
  }
  if (isValid === false) {
    return;
  }

  const from = fromUnit.value;
  const to = toUnit.value;
  const result = formatResult(convertValue(value, from, to));

  resultBox.textContent = `${result} ${to}`;
  conversionEquation.textContent = `${value} ${from} = ${result} ${to}`;
  const rate = formatResult(convertValue(1, from, to));
  conversionRate.textContent = `1 ${from} = ${rate} ${to}`;
});

resetBtn.addEventListener("click", function () {
  resetConvert();
});

valueInput.addEventListener("input", function() {
    valueInput.classList.remove("error");
    errorMessage.textContent = "";
    clearResult();
});

fromUnit.addEventListener("change", function() {
    clearResult();
});

toUnit.addEventListener("change", function() {
    clearResult();
})
