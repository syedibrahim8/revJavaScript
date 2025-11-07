// Function in js
/*
A function in Javascript is a block of code designed to perform a specific task

you can reuse it anywhere in yo code.
*/

// Important points of function 
// 1. declare a funcion
// 2. call a function

// How to write a function syntax

// 1. write function keyword
// 2. function name and add ()
// 3. add function block
// 4. call the function name


// Function statement & Function decleration
// Function expression
// Anonymous function

// 1.Simple Functions

function sayHello(){
    console.log("hello");
    console.log("hello");
}
sayHello();

function makeBiryani(){
    console.log("1. Get meat and ingrediants");
    console.log("2. cook biryani");
    console.log("3. eat biryani");
}
biryani();

// 2. Function with parameters
// Parameters ==> Passed as variable
// Arguments ==> Passed as values

function add(a, b, c){
    console.log(a+b+c);
}
add(10, 20, 30);

function whoAmi(fullname){
    console.log(`Iam ${fullname} of CFI`);
}
whoAmi("Ibrahim");

function person(fname, age, city){
    console.log(`Iam ${fname} and iam ${age} years old and I live in ${city}`);
}
person("Ibrahim", 20, "HYD");


// return keyword in functions

function sum(a, b){
    return a + b;
}
let total = sum(3, 6);
console.log(total*2);

//

function add(x, y){
    a = x + y;
    return a;
}
let final = add(4, 5);
console.log(final*3);

// Note:
// 1. use return to pass the value.
// 2. you cannot write anything after return.


// 4. function expressions 
// A Function can also be stored in a variable

let div = function (x, y){
    return x/y;
}
let total1 = div(4, 2);
console.log(total1*2);

// 5. Arrow Functions
let add = (x, y) =>{
    return x + y ;
}
let total2 = add(20, 30);
console.log(total2/2);