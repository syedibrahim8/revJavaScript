// Scoping in JavaScript
/*There are 3  types of scoping in JS
 1.Block scope
 2.Functional scope
 3.Global scope
 */

 //Block Scope
 /*
 {}==> block
 {_______
  _________}
 */

/*
 Block Scope                VAR  LET  CONST
 Inside of Block             Y    Y     Y  
 Outside of Block            Y    N     N
*/

// LET
{
    let a = 10
    console.log(a);
}
// console.log(a) ❌ can't access out of the blocks

// CONST    
{
    const b = 20   
    console.log(b);
}
// console.log(b) ❌ can't access out of the blocks



/*
Function Scope         VAR   LET   CONST
Inside of Function      Y     Y      Y
Outside of Function     N     N      N
*/

// function decleration 
// VAR
function hello(){
    var a = 10;
    console.log(a);
}
// function calling
hello();

// LET
function hey(){
    let a = 20;
    console.log(a);
}
hey();

// CONST
function yo(){
    const a = 30;
    console.log(a);
}
yo();


/*
Global Scope
Inside of Function
Inside of Blocks
*/

var a = 10;
let b = 20;
const c = 30;

// Inside block
{
    console.log(a);
    console.log(b);
    console.log(c);
}

// Inside function
function hi() {
    console.log(a, b, c);
 }
 hi();

// Anywhere 
 console.log(a, b, c);
