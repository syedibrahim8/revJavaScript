// Loops
/*
Loops are used to execute a block of code repository
as long as a condition is true
they help avoid writing the same code multipe times

// There are 2 types of loops
// 1. Basic loops
// 2. Advanced loops

// Basic loop ==> for loop, while loop, do while loop
*/

// for loop:
// Runs a block of code a specific number of times.

// Syntax foR ..for loop

// for (initialize,condition,increment)
// {
// code to repeat
// }

// 1. initialize ==> where to start
// 2. condition checks always for true to execute code block
// 3. code block (what to repeat)
// 4. increment the number

for (let i = 5;i <= 10; i++){
    console.log("hello", i);
}


// While loop syntax
// runs while the condition is true
// 1. Initialize
// 2. condition 
// 3. code block
// 4. increment

let i = 0;
while(i<11){
    console.log(i)
    i++
}

// do while loop

let j = 1;
do{
    console.log(j)
    j++
}while(j<=5);

// a special case loop where it executes the code atleast ones in worst case or
// even if the given condition is wrong

//tables loop

for(let i = 1;i<=10;i++){
    console.log(`7 X ${i} = ${i*7}`);
}

// while
let a = 1;
while(a <=100){
    console.log(`100 X ${a} = ${a*100}`)
    a++;
}
console.log("End of the table")

// do while
 let b = 1;
 do{
    console.log(`100 X ${a} = ${b*100}`)
    b++;
 }while(b <= 100)
    console.log("End of the table")