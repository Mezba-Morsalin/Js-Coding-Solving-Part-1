// Task 1

function celsiusToFahrenheit (celsius) {
    const fahrenheit = (celsius * 9/5) + 32
    return fahrenheit;
}

console.log(celsiusToFahrenheit(30));

function fahrenheitToCelsius (fahrenheit) {
    const celsius = (fahrenheit - 32) * 5/9;
    return celsius
}
console.log(fahrenheitToCelsius(90).toFixed(0));

// Task 2
function numberCount (numbers, length) {
    let count = 0;

    for (const number of numbers) {
        if (number === length) {
            count++;
        }
    }
    return count;
}
const numbers = [5,6,11,12,98, 5,11]
console.log(numberCount(numbers, 5));
console.log(numberCount(numbers, 98));

// Task 3
function vowelCount (str) {
    let count = 0;
    let vowel = "aeiou" ;
    for (const number of str) {
        if(vowel.includes(number))
        count++
    }
    return count ;
}

console.log(vowelCount("i am mejbah morsalin"))

// Task 4
function longWord (str) {
    let words = str.split(" ");
    let longest = "";
    for (const word of words) {
        if (word.length > longest.length) {
            longest = word;
        }
    }
    return longest;
}

const words2 = "I am learning Programming to become a programmer";
console.log(longWord(words2));

// Task 5
const random = Math.floor(Math.random() * (20-10 +1) +10);
console.log(random)