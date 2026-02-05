function humanFeet (inches) {
    let feet = inches / 12;
    const totalFeet = parseInt(feet);
    let inch = inches % 12;
    const totalFeetInches =totalFeet+ " ft " +inch
    return totalFeetInches;
}
const result = humanFeet(68);
console.log(result)

function kiloToMiles (kilo) {
    const mile = kilo * 1.60934;
    return mile;
}

const resultMiles = kiloToMiles(3);
console.log(resultMiles);

function milesToKilo (miles) {
    const kilo = miles * 0.62137;
    return kilo;
}

const resultKilo = milesToKilo(6);
console.log(resultKilo)