console.log("1.Open BMS");
console.log("2.Select Movie");
console.log("3.Select Seats");
console.log("4.Make Payments");
console.log("5.Ticket Booked");


//setTimeOut()

// setTimeout(() => {
//  console.log("1.Open BMS");
// }, 8000);


// setTimeout(() => {
// console.log("2.Select Movie");
// }, 3000);


// setTimeout(() => {
//  console.log("3.Select Seats");
// }, 5000);

// setTimeout(() => {
// console.log("4.Make Payments");
// }, 1000);

// setTimeout(() => {
//  console.log("5.Ticket Booked");
// }, 2000);


//Call back

setTimeout(() => {
 console.log("1.Open BMS");
  setTimeout(() => {
    console.log("2.Select Movie");

    setTimeout(() => {
      console.log("3.Select Seats");

    setTimeout(() => {
    console.log("4.Make Payments");

    setTimeout(() => {
    console.log("5.Ticket Booked");
}, 2000);

}, 1000);
}, 5000);
}, 3000);
}, 8000); 
