// Array methods

//1. at() method

let arr = ["hi","hello","bye"];
// console.log(arr.at(0));
// console.log(arr.at(2));
// syntax ==> arrayname.methodname(index)

//2. concat() Method
let arr1 = [10,20,30];
let arr2 = [40,50,60];

// let total = arr1.concat(arr2);
// console.log(total);

//3. fill() method
let fruits = ["Apple","Mango","Orange"];
// let total1 = fruits.fill("Pineapple");
console.log(fruits.fill("Pineapple"));
// fill is an array method which replace all the elements

//4. indexOf() method
let num = ["one","two","three","four"];
console.log(num.indexOf("one"));
// indexOf() is an array method which takes the value element and returns index number

//5. lastIndexOf()
let arr3 = [10,20,30,50,60,20,10,20];
console.log(arr3.lastIndexOf(10));

//6. length
let arr4 = [10,20,30,40,50,60];
console.log(arr4.length);
// it gives the count of number of elements in an array

//7. push()
// push is an array method 
// which adds a new element
// in the last position of the array
let arr5 = [10, 20, 30];
arr5.push(40);
console.log(arr5);

//8. pop()
// pop is an array method which deletes the last
// element from the array
arr5.pop();
console.log(arr5);

// 9. unshift()
let arr6 = [10,20,30];
arr6.unshift(5);
console.log(arr6);

// 10. shift()
let arr7 = [10,20,30];
arr7.shift();
console.log(arr7);

// 11. includes() method
let arr8 = ["syed","ibrahim","ali"];
console.log(arr8.includes("syed"));
console.log(arr8.includes("bro"));

// 12. join() method
let arrn = ["syed","ibrahim","ali"];
console.log(arr.join(" "));

// // 13. reverse() method
let arr9 = [10,9,8,7,6,5,4,3,2,1,0];
console.log(arr9.reverse());
// //
let arr10 = [24,12,6,43,8]
console.log(arr10.reverse());

// 14. sort()
let arr11 = [10,9,8,7,6,5,4,3,2,1];
console.log(arr11.sort((a, b)=> a-b));
// IIFE - Imediately Invoked Function Expression

// 15. flat() method
let arr12 = ["hello","hi",["bye","test"],"ok"]
console.log(arr12.flat());

// 16. Array.of() method
// A method is to used to create a new array
// without initializing array.
let element = Array.of("hi","hello",23,54,false);
console.log(element);

// 17. every() method
// check if every element in the array passes a test (return true/false)
// returns : true if all elements pass the condition, otherwise false

let numbers = [2,4,6,8];
let check = numbers.every((x)=>x>0);
console.log(check);
// or
// let check1 = numbers.every(test);
// function test(x){
//     return x > 0;
// }
// console.log(check1);

// 18. find() method
// returns the first element that satisfies a condition.
// return: the element itself, or undefined if not found.

let num1 = [2,3,4,5,6,7,8]
let check2 = num1.find((y)=> y >4 );
console.log(check2);

// 19. findIndex
/* 
Returns the index of the first index that satisfies a condition
returns : the index number, or -1 if not found */
let check3 = num.findIndex((y)=> y >4 );
console.log(check3);

// 20. forEach() method
// purpose : Executes a function for each element 
// Return value : undefined
// chainable : No
// changes original array : no
// common use : Logging, saving data

// ex : forEach just : just loops - doesn't return anything.

let number = [1,2,3,4,5]
number.forEach((x)=>{
    console.log(x*2); // doesn't change the original array
})
console.log(number);
//
let names = ["ibbu","syed","ali"];
names.forEach((x)=>{
    console.log(x);
})

// 21. map() method

// map method
// transform each element and 
// returns a new array

// return value : new array
// chainable : yes
// change original : yes
// common use case : creating new arrays

// ex : creates a new array with modified values and
// returns in a new array by default

let numbers1 = [1,2,3,4,5];
// numbers.forEach((x)=>{
//     console.log(x);
// })
let final = numbers1.map((x)=>x*2)
//console.log(final);

// 22. filter()
/* A filter() methods creates a new array filled with elements that passes a test (a condition you define in a function).
It does not change the original array. 
*/
let arr13 = [1,2,3,4,5,6,7,8,9,10];
let output = arr13.filter((x)=>x>5);
console.log(output);

let classRoom = [
    {
        fname: "Syed",
        age: 65,
        college: "JNTUH"
    },
    {
        fname: "Ibrahim",
        age: 40,
        college: "MJ"
    },
    {
        fname: "Ali",
        age: 20,
        college: "LRDS"
    },
    {
        fname: "kaifu",
        age: 25,
        college: "Drop"
    }
]

console.log(classRoom.filter((x)=>x.age < 40));

// 23. slice method
// The slice () method is used to copy or extract aportion of an aray
// without changing the original one

let arr14 = [10,20,30,40];
//index    0   1  2  3
// len     1   2  3  4

let output1 = arr14.slice(1,3);
console.log(output1);


// 24. some() method
/* 
the some () method checks if at least one element in an array passes atest (condition).
it returns :
true => if any element passes the condition 
false => if none do
*/

let arr15 = [2,4,6,8,11];
let result1 = arr15.every((x)=> x%2==0); // every method
let result2 = arr14.some((x)=> x%2==0);
console.log(result1); // for differentiate between every() and some() method
console.log(result2);

// 25.reduce () method

/*
the reduce() method runs a function on each element of an array to reduce it to
a single value(like sum, product, or combined result).
*/
// Reduce method has 3 parameters
// 1. accumulator => stores the previous step
// 2. currentvalue => current array element
// 3. initialvalue => starting value

let numbers2 = [10,20,30,40,50];
let total = numbers2.reduce((a,b)=>{
    return a * b
}, 1 )
console.log(total);

let str = ["H","E","L","L","O"]
let total1 = str.reduce((x,y)=>{
    return x+y;
})
console.log(total1);

// 26.reduceRight()
let str1 = ["H","E","L","L","O"]
let total2 = str1.reduceRight((x,y)=>{
    return x+y;
})
console.log(total2);