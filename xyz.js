console.log("very important js code");

// require("./path");
// All the code of the module is wrapped inside a IIFE function.

console.log(__filename);
console.log(__dirname);

// IIFE - Immediately Invoked Function Expression

// (function (module, require) {
//   require("/path");

//   // All the code of the module runs inside here
//   function calculateMultiply(a, b) {
//     const result = a * b;

//     console.log(result);
//   }

//   module.exports = { calculateMultiply };
// })(module);
