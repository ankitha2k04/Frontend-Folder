class Animal {
    constructor(name) {
        this.name = name;
    }
    eat(){
        console.log("Eating")
    }
}

class Dog extends Animal {
    constructor(name) {
        super(name);
    }
    bark() {
        super.eat();
        console.log("barking");
    }
}


let d = new Dog("Puppy");
console.log(d.name);
d.eat()
d.bark()

