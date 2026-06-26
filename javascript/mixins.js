//multiple inheritance is not directly possible in Javascript but using mixins its possible


const fly = {
    fly() {
        console.log("flying")
    }
}

const swim = {
    swim(){
        console.log("swim")
    }
}

class Duck {}

Object.assign(Duck.prototype,fly,swim);

let d = new Duck()
d.fly()
d.swim()