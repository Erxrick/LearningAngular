//named function
// ? signifies optional paramter
function add(num1: number, num2: number, num3?: number) : number {
    //ternaries look normal
    return num3 ? num1 + num2 + num3 : num1 + num2;
}

console.log(add(2,3));

console.log(add(2,3, 5));

//lambda shenanigans are common (arrow function)
//default values look the same as c#
const subtract = (num1: number, num2: number, num3 = 10) : number => num1 - num2 - num3;

console.log(subtract(2, 3));

console.log(subtract(2, 3, 5));

//function expression
const multiply = function(num1: number, num2: number) : number {
    return num1 * num2;
}

//rest paramaters - still not super clear on them, and why not just use like an array?
function add2(num1: number, num2: number, ...num3: number[]) : number {
    return num1 + num2 + num3.reduce((a,b) => a + b, 0);
}

let numbers = [1,2,3,4,5];
console.log(add2(2,3, ...numbers));

//ahhh, you can implicitly keep adding items as if it was being put into an array
console.log(add2(2,3, 4,5,6,7,8,9,1,2,3));

//generic function - can use T or Type
function getItems<Type>(items: Type[]) : Type[] {
    return new Array<Type>().concat(items);
}

let concatResult = getItems<number>([1,2,3,4,5]);

console.log(concatResult);