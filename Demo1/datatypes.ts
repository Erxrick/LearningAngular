let lname : string;

lname = "Zach";

let newname = lname.toUpperCase();

console.log(newname);

let age : number;

age = 25;

let dob = "25";
let result = parseInt(dob);

let isValid : boolean = false;

console.log(isValid);

let empList : string[];
empList = ["test1", "test23", "bob"];

let numList : Array<number>;
numList = [1,2,3,4,5];

let results = numList.filter((num)=> num > 2);

let num = numList.find((num) => num === 2);

let sum = numList.reduce((prev, num) => prev + num);

console.log(results);
console.log(num);
console.log(sum);

const enum Color { //tutorial I followed along with mentioned const should make this compile with just the backing value, but it doesnt look like thats the case anymore
    Red,
    Green,
    Blue
}

let c : Color = Color.Blue;

console.log(c);

//tuples
let swapNumbs : [firstNumber: number, secondNumber: number];

function swapNumbers(num1: number, num2: number) : [number, number] {
    return [num2, num1];
}

swapNumbs = swapNumbers(10, 20);

console.log(swapNumbs);

//any bad for TS, kinda beats the whole point of typescript
let department: any;

department = "IT";
department = 10;

