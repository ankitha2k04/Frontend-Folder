//function for time out

function wait(ms) {
   return new Promise((resolve) => setTimeout(resolve,ms));
}

async function  BookTickets() {
   await wait(8000);
    console.log("1.Open BMS");
    await wait(3000);
    console.log("2.Select Movie");
     await wait(5000);
    console.log("3.Select Seats");
     await wait(1000);
    console.log("4.Make Payments");
      await wait(2000);
    console.log("5.Ticket Booked");    
}

BookTickets();