// even Number average
function evenNumbers (numbers) {
    let even = []
    for(const number of numbers) {
        if (number % 2 === 0) {
            even.push(number)
        }
    }
    let sum = 0;
        
        for (let number2 of even) {
            sum = sum +number2;
        }
        let count = even.length;
        let average = sum / count;
        return average;
}
const evenNumbers2 = [12,56,27,33,68,33]
const result = evenNumbers(evenNumbers2);
console.log(result.toFixed(2));

// odd Number average

function oddNumber (numbers) {
    let odd = [];
    for (const number of numbers) {
        if (number % 2 === 1) {
            odd.push(number)
        }
    }
    let sum = 0;
    for (const num of odd) {
        sum = sum + num;
    }
    let count = odd.length;
    let average = sum / count;
    return average
}

const oddNumbers = [13,12,39,36,22,27];
const oddResult = oddNumber(oddNumbers)
console.log(oddResult.toFixed(2))

