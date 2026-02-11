// Rest operator
function sum(number1, number2, ...abc123) {
  //   console.log(abc123);
  console.log(number1);
  console.log(number2);
  let total = 0;
  for (let i = 0; i < abc123.length; i++) {
    total += abc123[i];
  }
  return total;
}
console.log(sum(1, 2, 3, 4, 123, 12, 2, 3, 4, 5, 1, 2, 3, 4, 5, 1, 2, 3, 4, 5)); // 15
