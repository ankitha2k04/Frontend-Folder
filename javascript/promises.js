const p = new Promise((resolve,reject)=> {
    let app = "bms";
    if (app === "bms") {
        resolve();
    } else {
        reject(new Error ("Bms not found"));
    }
})

p.then(() => {
    return new Promise((resolve) => {
     setTimeout(() => {
         console.log("1.Open BMS");
         resolve();
          }, 2000);
   });
})

p.then(() => {
    return new Promise((resolve) => {
     setTimeout(() => {
         console.log("2.filter movie");
         resolve();
          }, 3000);
   });
})

p.then(() => {
    return new Promise((resolve) => {
     setTimeout(() => {
         console.log("3.Select seats");
         resolve();
          }, 5000);
   });
})

p.then(() => {
    return new Promise((resolve) => {
     setTimeout(() => {
         console.log("4.Make payment");
         resolve();
          }, 6000);
   });
})

p.then(() => {
    return new Promise((resolve) => {
     setTimeout(() => {
         console.log("5.Ticket booked");
         resolve();
          }, 7000);
   });
})

p.catch((e) => {
    console.log("Error handled", e.message);
})

p.finally(() => {
    console.log("Application closed");
})