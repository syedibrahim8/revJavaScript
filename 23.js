// Recursion is when a function calls itself to solve a smaller version of the same problem
// untill it reaches a base case (a stopping point).
// function hello(){
//     console.log("Hello CFI")
//     hello()
// }
// hello()

// factorial in JS
function fact(n){
    if(n==0){
        return 1;
    }
    return n * fact (n-1);
}
let output = fact (7);
console.log(output);