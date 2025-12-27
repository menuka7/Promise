// error-handling
// 2 type of error
// 1.runtime error
// 2.compile time error
// console.log(H)
// console.log(1)
// console.log(2)
// console.log(4)
// EvalError
// RangeError
// ReferenceError
// SyntaxError
// TypeError
// console.log(a)
// let x=100
// console.log(null.toUppercase())
// try {
//   console.log(a);
// } catch (error) {
//   console.log(error.name);
//   console.log(error.message);
//   //   console.log(error.stack);
// } finally {
//   console.log("finally");
// }
// console.log("end");

async function getProducts() {
  try {
    let res = await fetch("https://dummyjson.com/products");
    res = await res.json();
    console.log(res);
  } catch (error) {
    console.log(error);
  }
}
console.log("Out")
getProducts()