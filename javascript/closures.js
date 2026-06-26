// returns the function as the output

function outer() {
    var a = 3;
    return function inner() {
        console.log(a);
    }
}

console.log(outer());