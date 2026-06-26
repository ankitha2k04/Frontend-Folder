// let student = {
//     name : "Ankitha",
//     age : 22,
//     study() {
//         console.log("Studying");
//     }
// }

// console.log(student.name);
// console.log(student.age);
// student.study();


// class Student {
//     name = "Anil"
//     age = 20

//     study() {
//         console.log("Do not study")
//     }
// }

// let s = new Student()
//  console.log(s.name);
//  console.log(s.age);
//  s.study();



class Student {
    constructor(name,age) {
        this.name = name;
        this.age = age;
    }

    study() {
        console.log(this.name,"Do not study")
    }
}

let s = new Student("Anil",20)
 console.log(s.name);
 console.log(s.age);
 s.study();

let s1 = new Student("Ajay",20)
 console.log(s1.name);
 console.log(s1.age);
 s1.study();