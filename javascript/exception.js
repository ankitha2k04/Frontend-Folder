//try ==> error code
//catch() ==> error handling

// console.log("Program started")
// try {
//     a = 10/b;
//     console.log(a);
// } catch(e) {
//      console.log("Error Handled successfully" , e.message);
// }
// finally {
// console.log("Program ended");
// }


//throw

let age = 8
try {
    if (age < 18) {
        throw new Error("Age is below 18, Not eligible");
    }
} catch(e) {
    console.log(e.message);
}
finally {
    console.log("ThankYou");
}