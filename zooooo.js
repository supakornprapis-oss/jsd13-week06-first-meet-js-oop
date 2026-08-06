// the class tempate/blueprint/prototype (Encapsulation)

class Animal {
    constructor(name, species) {
        this.name = name;
        this.species = species;
        this.hunger = 50;
        this.sleep = 60;
    }

    makeSound() {
        console.log(`${this.name} make a sound.`)
    }

    eat() {
        this.hunger = this.hunger - 10;
        this
        console.log(
            `${this.name} the ${this.species} ate.Hunger level in now ${this.hunger}`,
        );
    }

    speed() {
        this.sleep = this.sleep + 30;
        console.log(
            `${this.name} the ${this.species} take a sleep level in now ${this.sleep}`,
        );
    }
}

// Sub class


class snake extends Animal {
    constructor(name, species, bodylength) {
        super(name, species);
        this.bodylength = bodylength;
    }

    makeSound() {
        console.log(`${this.name} roar: Fruu Fruu`)
    }
}

class puma extends Animal {
    constructor(name, species, taillength) {
        super(name, species);
        this.bodylength = taillength;
    }

    makeSound() {
        console.log(`${this.name} roar: Growl Growl`)
    }
}

class elephant extends Animal {
    constructor(name, species, weightbody) {
        super(name, species);
        this.weightbody = weightbody;
    }

    makeSound() {
        console.log(`${this.name} roar: Pann Pann`)
    }
}

const coconut = new snake("coconut", "snakes", "5 feet");
const coline = new puma("Coline", "wildcat", "3 feet");
const phlayngam = new elephant("phlayngam", "elephants", "2 ton");

console.log
coconut.eat();
coline.eat();
phlayngam.eat();

console.log
coconut.makeSound();
coline.makeSound();
phlayngam.makeSound();

console.log
coconut.speed();
coline.speed();
phlayngam.speed();



