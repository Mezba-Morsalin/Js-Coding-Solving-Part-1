let a = 5;
let b = 6

const temp = a
a = b;

b = temp;

console.log(a,b)

let x = [2]
let y = [3]

[x,y] = [y,x]
console.log(x,y)