// class Employee {
//     constructor(name, age, role) {
//         this.name = name;
//         this.age = age;
//         this.role = role;
//     }

//     display() {
//         console.log (`Name: ${this.name}, Age: ${this.age}, Role: ${this.role}`);
//     }

//     designation() {
//         console.log(`Designation: ${this.role}`);
//     }
// }


// class Developer extends Employee {
//     work() {
//         console.log("I do coding");
//     }
// }

// class Tester extends Employee {
//     work() {
//         console.log("I do Testing");
//     }
// }

// let d = new Developer("Ankitha",23,"Developer");
// d.display();
// d.designation();
// d.work();

// let t = new Tester("Anil",21,"Tester");
// t.display();
// t.designation();
// t.work();


// Hybrid inheritance
class Animal {
    eat(){
        console.log("Eating")
    }
}

class Dog extends Animal {
    bark() {
        console.log("barking");
    }
}

class Cat extends Animal {
    meow() {
        console.log("meow")
    }
}

class Puppy extends Dog {
    puppy(){
    console.log("Puppy is kavya")
    }
}


let d = new Dog();
d.bark();
d.eat();

let c = new Cat();
c.meow()
c.eat()

let p = new Puppy() 
p.bark();
p.puppy();