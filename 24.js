// Synchronous vs Asynchronous
/*
In synchronous code, each line runs one after another, waiting
for the previous one to finish before moving on

JS waits for each line to complete before running to next one.

These run immediately, line by line, and block the next task untill they finish.
*/

// Ex

console.log("step1");
console.log("step2");
console.log("step3");

// Synchronus
/*
|           Type             |                    Example                    |
|----------------------------|-----------------------------------------------|
| Normal code execution      |`console.log()`,variable decleration           |
| Math operations            | `let sum = a + b;`                            |
| Loops                      |`for`,`while,`do.....while`                    |
| conditional statements     | `if`,`else`,`switch`                          |
| Function calls (normal)    | `function myfunc(){}`->`myfunc()`             |
| JSON parsing               | `JSON.parse()`,`JSON.stringify()`             |
| DOM manipulation (usually) |`document.getElementById(), element.innerHTML = "..." |
| Error handling             | try{...} catch(err){...}                      |
| Blocking alerts            | alert(), prompt(), confirm()                  |
|----------------------------|-----------------------------------------------|

These executes in order and block the call stack until done
*/

// Asynchronus (non blocking)
/*
These are delegated to the browser or Node.js API's and run in the background, allowing
JS to move on.

|           Type             |                         Example                          |
|----------------------------|----------------------------------------------------------|
| Timers                     | setTimeout(), setInterval()                              |
| Promises                   | Promise.resolve(), Promise.reject(), .then(), .catch()   |
| Async functions            | async function getData() {await fetch(...)}              |
| Fetch API                  | fetch("https://api.example.com")                         |
| Network requests           | XMLHttpRequest, axios.get()                              |
| File system (Node.js)      | fs.readFile(), fs.writeFile() (async versions)           |
| Database queries           |MongoDB, MySQL queries, etc.                              |
| Event listeners            | button.addEventListener("click",...)                     |
| Animation frames           | requestAnimationFrame()                                  |
| Web Workers                | Background threads for heavy computation                 |
|----------------------------|----------------------------------------------------------|
*/