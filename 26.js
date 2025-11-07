// try....catch...finally
// It's a way to handle errors in javascript so your program doesn't crash

// syntax

try{
    // code that might cause an error
}catch(error){
    //code that runs *if* an error happens
}finally{
    // code that always run (error or not)
}

try {
    let output = 10/0;
    console.log(output);
    console.log(output+a);
}catch(error){
    console.log("Got Error!");
    console.log(error.name,error.message);
}finally{
    console.log("Hello I'll be there");
}

// throw in Javascript
/*
throw is used to manually create (throw) an error in your code.

you can think of it like saying:
"if something goes wrong here, stop everything and jump to catch block"
*/

try{
    let age = 15;
    if (age < 18){
        throw "You must be 18 years older";
    }
    console.log("welcome");
}catch(error){
    console.log(error);
}