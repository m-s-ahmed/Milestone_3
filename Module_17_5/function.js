function hello() {
  console.log("I am a function");
}
hello();

function addition(a, b) {
  let sum = a + b;
  console.log("Sum is= " + sum);
  console.log("Sum is= ", sum);
  return sum;
}
addition(10, 10);
let result = addition(5, 5);
console.log(result);
