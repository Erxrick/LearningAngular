import { type Login, type IUser } from './interface';
//auto did the below, I kinda like it more but tutorial I was following did the above
//import type IUser = require('./interface');

interface Address {
    street: string;
    city: string;
    state: string;
    pin: string
}

class Employee implements Login{
    // ! makes the error squiggle go away
    // # or private is used to make something private
    #id: number;
    name: string;
    address: Address;

    get empId() : number {
        return this.#id;
    }

    set empId(id: number) {
        this.#id = id;
    }

    static getEmployeeCount(): number {
        return 50;
    }

    //cannot have multiple constructors
    constructor(id: number, name: string, address: Address) {
        this.address = address;
        this.#id = id;
        this.name = name;
    }

    Login(): IUser {
        return { name: "John", id: 1, email: ""};
    }

    getNameWithAddress() : string {
        //fancy concat uses tilda tik and curly brackets
        return `${this.name}  {this.address}`;
    }
}

let john = new Employee(1, "jogn", {street: "ABC", city: "Wasilla", state: "Alaska", pin: "1234"});

john.empId = 100;

console.log(john.empId);

//static stuff looks like normal from class name
Employee.getEmployeeCount();

//from default constructor
// john.id = 1;
// john.name = "john";
// john.address = "Highway 71";

console.log(john);

class Manager extends Employee {

    constructor(id: number, name: string, address: string)
    {
        super(id, name, {street: "ABC", city: "Wasilla", state: "Alaska", pin: "1234"});
    }
}