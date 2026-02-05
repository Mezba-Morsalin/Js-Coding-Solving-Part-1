function leapYear4 (leap) {
    if (leap % 4 === 0) {
        return true;
    }
    else {
        return false;
    }
}
const result = leapYear4(2048);
console.log(result)

function leapYear (leap) {
    if (leap % 100 !== 0 && leap % 4 === 0) {
        return true;
    }
    else if (leap % 400 == 0) {
        return true;
    }
    return false;
}
const result2 = leapYear(2028,2030);
const result3 = leapYear();
const result1 = leapYear();
const result4 = leapYear();

console.log(result1);