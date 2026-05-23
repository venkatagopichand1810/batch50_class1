// // operators....are special symbols used to perform operations on values and variables in javascript 


// // arithmetic, assignment, comparison, logical, increment/decrement, 
// // string opeatators, ternary operator, typeof, instanceof, bitwise, 
// // nullish coalescing operator, optional chianing operator, spread/rest operator


// // addtio, substactio,..diviio, moduels, multiplication

// // let a = 10; 
// // let b = 20;
// // console.log(a + b);
// // console.log(a - b);
// // console.log(a * b);
// // console.log(a/b);
// // console.log(a % b);
// // console.log(a ** b)


// // assignmetn operator (= )...compound assignmetn operator

// // let x = 10;
// // x -= 5; //x = x + 5
// // console.log(x)


// // comparison operator..boolean either true/false

// // == it will check only the "value"
// let a = 100;
// let b = "100";
// console.log(a == b);
// console.log(a === b); //equality opeator...value and type
// console.log(a != b)
// console.log(a !== b)
// console.log(10 > 20);
// console.log(10 < 20)
// console.log(10 >= 10);


// // logical operators... && and || and !

// // &&, both should be true = true, in all ther other cases it will be false
// // ||, if both is false is false, ture
// // true ...!true = false
// let age = 100;
// let hasID = true;
// console.log(age>18 && hasID);
// console.log(age<18 || hasID);
// console.log(!hasID)


// //increment

// let x = 5;
// x++;
// console.log(x)


// // ternary operator
// // condition ? firstvalue: secondvalue;

// let age1 = 28;
// let result = age1 >= 18 ? "adult" : "minor";
// console.log(result)


// //returns right value when the left value is null or undefined

// let username = undefined;
// console.log(username ?? "Welcome Guest")


let price = 1000;

let twoTimes = price * 2;

let discount = 200;

let afterDiscount = twoTimes - discount;

// gst 18%
let tax = afterDiscount * 18 / 100;

//final total
let total = afterDiscount + tax;

// check the free delivary
let delivary = total > 500 ? "Free delivary" : "Delivary charges apply 70 rupees";

console.log("ORiginal price", price);
console.log("After discount", afterDiscount);
console.log("tax", tax);
console.log("total amount", total);
console.log(delivary)