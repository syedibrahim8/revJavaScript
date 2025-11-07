// Operators in Java script
// Types of Operators

/*
 1.Arithmetic Operators
 2.Assignment Operators
 3.Comparison Operators
 4.Logical Operators
 5.Bitwise Operators
 6.Ternary Operators
 7.Typeof operators
 8.String operators
 9.Nullish Coalescing & Optional Chaining
 10.Spread & Rest Operators 
*/

// 2 + 3 = 5;
// + is an operator
// 2 and 3 are operands

// 1.Arithmetic Operator
/*
 |Operator |    Description     |Example |Result |
 |---------|--------------------|--------|-------|
 |    +    |     Addition       |  5+2   |   7   |
 |    -    |    Substraction    |  5-2   |   3   |
 |    *    |   Multiplication   |  5*2   |   10  |
 |    /    |      Division      |  5/2   |   2.5 |
 |    %    | Modulus (Remainder)|  5%2   |   1   |
 |    **   |    Exponential     |  2**3  |   8   |
 */

 // Example 1

 let p = 5;
 let q = 6;
 console.log(p+q);
 console.log(p-q);
 console.log(p*q);
 console.log(p/q);
 console.log(p%q);
 console.log(p**q);

 // Example 2

 let x = 5;
 let y = 6;
 c = x + y;
 console.log(c);
 d = x - y;
 console.log(d);
 e = x * y;
 console.log(e);
 f = x / y;
 console.log(f);
 g = x % y;
 console.log(g);
 h = x ** y;
 console.log(h); 



// Assignmet Operator
/*
 | Operator | Example  |   Same as   |
 | -------- | -------  | ----------- |
 |    =     |  x = 5   |  x = 5      |
 |    +=    |  x += 5  |  x = x + 5  |
 |    -=    |  x -= 5  |  x = x - 5  |
 |    *=    |  x *= 5  |  x = x * 5  |
 |    /=    |  x /= 5  |  x = x / 5  |
 |    **=   |  x **= 5 |  x = x ** 5 |
*/

// Example 1
 let box = 5;
 console.log(box);
 console.log(box+=5);
 console.log(box-=2);
 console.log(box*=3);
 console.log(box/=2);
 console.log(box**=2);

// Example 2
 let bin = 5;
 console.log(bin);
 bin += 5;
 console.log(bin);
 bin -= 2;
 console.log(bin);
 bin *= 3;
 console.log(bin);
 bin /= 2;
 console.log(bin);
 bin **= 2;
 console.log(bin);



// Bitwise Operator
// Bitwise Operator treat its opereands as a set of 32 bit binary digits (zero's and one's)
// and perform action. Therefore, the result is shown as a decimal.
/*
| Operator |     Name    |   Example   |
|----------|-------------|-------------|
|    &     | Bitwise AND |    x & y    |
|    |     | Bitwise OR  |    x | y    |
|    ^     | Bitwise XOR |    x ^ y    |
|    ~     | Bitwise NOT |    x ~ y    |
*/
/* Note : JavaScript minimum and maximum number ranges from 
        ==> -(2^53-1) to (2^53-1)
        ==> -9,007,199,254,740,991
    but, Bitiwse only works till
    ==> -(2^31) to (2^31-1)
    ==> -2147483648 to 21474883647     
*/


// Example
let a = 10;
let b = 2;
console.log(a & b);           // AND operator
console.log(a | b);           // OR operator
console.log(a ^ b);           // XOR  operator
console.log(~a);              // (~x) = -(x+1) NOT operator



// Comparison Operator
// Comparison Operators compare two values 
// and returns a boolean value either true or false
/*
| Operator |      Description      |  Example  |
|----------|-----------------------|-----------|
|    ==    |       Equals to       |  x == y   |
|----------|-----------------------|-----------|
|    !=    |     NOt equals to     |  x != y   |
|----------|-----------------------|-----------|
|          |   Returns true only   |           |
|    ===   |   if value and data   |  x === y  |
|          |     type are same     |           |
|----------|-----------------------|-----------|
|          |   Returns true only   |           |
|    !==   |   if value and data   |  x !== y  |
|          |    type aren't same   |           |
|----------|-----------------------|-----------|
|    <     |       Less than       |   x < y   |
|----------|-----------------------|-----------|
|    <=    |   Less than equal to  |  x <= y   |
|----------|-----------------------|-----------|
|    >     |     Greater than      |   x > y   |
|----------|-----------------------|-----------|
|    >=    | Greater than equal to |  x >= y   |
*/

let a1 = 5;       // number
let b1 = "5";     // string
let c1 = 3;       // number
let d1 = 2;       // number
let e1 = 5;       // number
  
console.log(a1==e1);
console.log(a1==b1);
console.log(a1===b1);
console.log(a1!=d1);
console.log(a1!==b1);
console.log(a1<c1);
console.log(a1<=c1);
console.log(a1>c1);
console.log(a1>=c1);


//typeof operator

let firstname = "Ibrahim";
let age = 20;
let isAlive = true;
let bankBalance = 1234567890987654n;
let sleeping = null;
let laptop;

console.log(typeof firstname);
console.log(typeof age);
console.log(typeof true);
console.log(typeof 1234567890987654n);
console.log(typeof null);
console.log(typeof laptop);


let myDetails = {
    fullName : "Syed Ibrahim",
    aadharcard : "12345678",
    phone : "+1234567890",
    age : 20,
    isAlive : true
};
console.log(typeof myDetails);

let cfiStudents = ["Ibrahim", "Zoheb", "Rayyan"];
console.log(typeof cfiStudents);

// Note : By default all Non Primitive Datatype is object
// In Non Primitive we have objects and arrays


// Ternary operator
/*
Its a shortcut of writing if...else statements - all in one line.
*/

// syntax => condition ? doThisIfTrue : doThisIsFalse;

let z = 20;
let output = z > 18 ? "Vote" : "No vote";
console.log(output);

