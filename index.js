const btnEl = document.getElementById("btn-convert");
const inputEl = document.getElementById("input-text");
const meterFeet = document.getElementById("meter-feet");
const literGallon = document.getElementById("liter-gallon");
const kilogramPound = document.getElementById("kilogram-pound");
let meters_converted = 0;
let feet_converted = 0;
let liters_converted = 0;
let gallons_converted = 0;
let kilograms_converted = 0;
let pounds_converted = 0;
let inputNumber = Number(inputEl.value);


btnEl.addEventListener("click", function(){
    inputNumber = Number(inputEl.value);
    convert(inputNumber);
    renderResults();
});

inputEl.addEventListener("focus", function(){
    inputEl.value = "";
})

function convert(number){
    meters_converted = (number * 3.281).toFixed(2);
    feet_converted = (number / 3.281).toFixed(2);
    liters_converted =(number * 0.264).toFixed(2);
    gallons_converted = (number / 0.264).toFixed(2);
    kilograms_converted = (number * 2.204).toFixed(2);
    pounds_converted = (number / 2.204).toFixed(2);
}

function  renderResults(){
    meterFeet.textContent = `${inputNumber} meters = ${meters_converted} feet |
                             ${inputNumber} feet = ${feet_converted} meters`;

    literGallon.textContent = `${inputNumber} liters = ${liters_converted} gallons |
                             ${inputNumber} gallons = ${gallons_converted} liters`;

    kilogramPound.textContent = `${inputNumber} pounds = ${kilograms_converted} pounds |
                             ${inputNumber} pounds = ${pounds_converted} kilos`;
}
