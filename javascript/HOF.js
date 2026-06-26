//Function that takes another function as an argument
//HOF
function order(callPrepare, callServe) {
    console.log("Food Oredered");
    callPrepare();
    callServe();
}

//CallBack function
function prepare() {
    console.log("Prepare food");
}

function serve() {
    console.log("serve the food");
}


order(prepare,serve);



const numbers = [1, 2, 3, 4, 5, 6];


// Step 1: Double each number
const doubled = numbers.map(num => num * 2);


// Step 2: Keep only numbers greater than 5
const filtered = doubled.filter(num => num > 5);


// Step 3: Find the sum of remaining numbers
const total = filtered.reduce((sum, num) => sum + num, 0);


console.log("Doubled:", doubled);   // [2, 4, 6, 8, 10, 12]
console.log("Filtered:", filtered); // [6, 8, 10, 12]
console.log("Total:", total) 