// //Array 2 ways
// //[]
// //let stu_info = [1, "Anil", 19, "BCA"];
// //console.log(stu_info);

// //let arr = new Array(1, 2, 3, 4);
// //console.log(arr);

// //to insert
// //arr.push(5);//at end
// //console.log("After push" ,arr);

// //arr.unshift(0);// at the beginning
// //console.log("After unshift", arr);

// //to remove
// //arr.pop();
// //console.log("After pop", arr);

// //arr.shift();
// //console.log("Ater shift", arr);

// //Splice : special method int js used to modify the original array

// //let nums = [10,20,30,40,50];
// //console.log(nums);
// //nums.splice(1,2);
// //console.log("After deleting 2 elements",nums);

// let nums1 = [10,20,30,40,50];
// console.log(nums1);
// nums1.splice(5,0,60,70 );
// console.log("After adding 2 elements",nums1);
// nums1.splice(5,2)
// console.log("Deleting at end" , nums1)
// nums1.splice(1,1,200)
// console.log("Replacing by deleting" , nums1)


// //slice : used to return the part of array do not modify the original array

// let arr = ["Anil","Anki","Venky","Ajay"];
// console.log(arr);
// console.log(arr.slice(0,2));
// console.log(arr);

// //indexOf : returns the index value
// console.log(arr.indexOf("Anki"));
// //includes : returns the boolean value
// console.log(arr.includes("Kavya"));

// //sort:  sorts the array elements
// console.log(arr.sort());
// //reverse: reverses the array
// console.log(arr.reverse());


// //foreach function
// let fruits = ["apple", "banana", "cherry"]
// fruits.forEach(fruit => console.log(fruit)) //fruit- is act as pointer
// // if u need o/p  in same line use [process.stdout.write(fruit + " ")]
// let numbers1 = [1,2,3]
// numbers1.forEach(i => console.log(`The numbers is ${i}`));
// numbers1.forEach(i => console.log(`The numbers is ${i * 5}`));

// //map function
// let num4=  [1,2,30]
// let squared = num4.map(num => num * num)
// console.log(squared)

// //filter
// let nums3 = [1,2,3,4,5,6]
// let eveNum = nums3.filter(n => n % 2 == 0)
// console.log(eveNum)


// let numbers = [1,2,3,4];
// let fun = numbers.reduce((sum, nums) => sum + nums , 0);
// console.log(fun);


// let arr1 = [1, 2, 3, 4];
// let arr2 = [5, 6, 7, 8];
// let concate = arr1.concat(arr2);
// console.log(concate);


// let String = ["Hello" , "World"];
// let word = String.join(" ");
// console.log(word);

// let j = concate.concat(String);
// console.log(j);

// let join = j.join(" ");
// console.log(join);

//unpacking of arrays

let fruits = ["apple" , "banana" , "Cherry"];
let [f1, f2, f3] = fruits;
console.log(f1);
console.log(f3);