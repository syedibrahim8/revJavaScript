// how to calculate time of codes
console.time("Start")
let x = 5;
for(i = 1;i<=100;i++){
    console.log(`${x} X ${i} = ${x*i}`);
}
console.timeEnd("Start")