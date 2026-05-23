

// var a = 100;
// var a = "100"
// console.log(typeof a); //typeof is the inbuilt operator used to find the type of the value


// data types 
// 1) primtive data types (single values)
// 2) non primitve data types (refernce data types), (complex values)


// primitive data types


// number... used to store the numeric values..both integer & floating point number 

// let age = 30; 
// let price = 99.99;
// console.log(typeof price);


// // string ...used to store the text "" or ''
// var name = 'venkat';
// var fName = "ram";
// console.log(typeof name
// )


// boolean... stores only true or false

// let isLoggedIn = true; 
// let isAdmin = false;

// console.log(typeof isAdmin)


// undefined....when variable is declared but value is not assigned

// let username;
// console.log(typeof username) ; // undefined


// Null, represents the empty or no value

// let user = null;
// console.log(typeof user) ;; //object


// bigInt, symbol... primitive...


// non-primitive data types


// object, fucction, array etc

// object store data in key - value/property pair.. { }..if we wamnt to access the propety.. then we use . operator

let student = {
    name: "venkat",
    city: "chennai",
    state: "TN",
    country: "india"
}

console.log(student.name, student.country)



// array...stores muliple values in one variable..IF we wanted to access the value we have use index, in array index will start from 0

const mobiles = ["OPPO","VIVO", "SAMSUNG", "BPL", true, 10, {name: 'ram'}];
// mobiles = ["OPPO","VIVO", "SAMSUNG", "BPL"];
// console.log(mobiles.length)
// console.log(mobiles[0])
// console.log(mobiles[1]);
// console.log(mobiles[2])
// console.log(mobiles[3]);
// console.log(mobiles);

mobiles.push("iphone");

console.log(mobiles);

// not declartin, not ressing,...we are just modification

// function, date