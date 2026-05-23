var value = 100;

console.log(value + 100)
console.log(value + 10)
console.log(value + 50)
console.log(value + 50 + 5) 

var a = 10;
var b = 20; 
var c = 40;
var d = (a + b + c);
console.log(d)



// var is the keyword in js used to declare 
// the variables.with var, we can store the data values, 


var name = "venkat";
console.log(name)


// redeclaration is possible in javascript with var
var something = 100;  // we are declaring the variable "something" and assigning the value "100"
var something = 200; // we are redeclaring the variable "somehting" and assinging the value "200"
var something = 100; 
console.log(something)


// reassignment is possible in javascript with var

var value = 200;  //assigning 
value = 500; //reassinging
console.log(value)



// var....var is not the block scope
var a = 100;;  //this is outside the block // a = 100
{
    var a = 10; //inside the block value is 10
    console.log("inside the block", a); //10
    var a = 200;
}
var a = 500
console.log("outside the block", a); //200



