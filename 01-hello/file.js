const fs = require("fs");

console.log("1");

// blocking after printing 1 it will execute the readFile first then only move to further functions
const result = fs.readFileSync("test.txt", "utf-8");
console.log(result);

// Now this is a non-blocking means it will not wait for the readFileSync function to be executed, but instead it will execute all the tasks that take less time and execute them first.
fs.readFileSync("test.txt", "utf-8", (err, result) => {
  console.log(result);
});

console.log("2");
console.log("3");
console.log("4");
