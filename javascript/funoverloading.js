
function add() {
    console.log(10 + 10);
}

function add(a) {
    console.log(a + 10);
}

function add(a,b) {
    console.log(a + b);
}

add();
add(10);
add(10,20);
function addition(...numbers) {
    let sum = 0;
    for(let nums of numbers){
           sum += nums;
    }
    return sum;
}

console.log(addition(10));
console.log(addition(10,10));
console.log(addition(10,20,30));
console.log(addition(10,20,30,40));

console.log(a);// undefined
var a = 10;

// reference error console.log(b) let & const =>value will be in TDZ
const b = 20;
console.log(b)


