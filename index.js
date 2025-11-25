let converBtn = document.getElementById("convertButton")
let length = document.getElementById("Length-p")
let input = document.getElementById("inputValue")
let volume = document.getElementById("Volume-p")
let mass = document.getElementById("Mass-p")



 function convertUnits() {
    let volumeP = `<p id="Volume-p">${input.value} liters = ${(input.value * 0.264172).toFixed(2)} gallons | ${input.value} gallons = ${(input.value / 0.264172).toFixed(3)} liters</p>`
    let massP = `<p id="Mass-p">${input.value} kilos = ${(input.value * 2.20462).toFixed(2)} pounds | ${input.value} pounds = ${(input.value / 2.20462).toFixed(3)} kilos</p>`
    let lengthP = `<p id="Length-p">${input.value} meters = ${(input.value * 3.28084).toFixed(2)} feet | ${input.value} feet = ${(input.value / 3.28084).toFixed(3)} meters</p>`
    length.innerHTML = lengthP
    volume.innerHTML = volumeP
    mass.innerHTML = massP
}

