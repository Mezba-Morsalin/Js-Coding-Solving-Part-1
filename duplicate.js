function duplicate (array) {
    let sum = []
    for (let num of array) {
        if (sum.includes(num) !== true) {
            sum.push(num)
        }
    }
    return sum;
}
const numbers = duplicate([2,4,2,5,6,5,4,6]);
console.log(numbers);

function duplicate (array) {
    let sum = [];
    for (num of array) {
        if (sum.includes(num) === false) {
            sum.push(num)
        }
    }
    return sum;
}

const members =duplicate(["Mejbah", "Kawsar","Alvi", "Kawsar", "Alvi", "Mejbah"]);
console.log(members)


