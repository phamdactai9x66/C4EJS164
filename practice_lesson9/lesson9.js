// bai 1

// const student = { name: "John", age: 20 };

// console.log(student);

// student.major = "Computer Science";

// console.log(student);

// bai 2

// const person = { name: "Alice", age: 25, job: "Designer" };

// console.log(person);

// delete person.job;

// console.log(person);

// bai 3

// const car = { brand: "Toyota", model: "Camry", year: 2020 };

// let count = 0;

// cho arr
// for (let index = 0; index < array.length; index++) {
//     const element = array[index];

// }

// for obj

// for (const key in car) {
//   count = count + 1;
// }

// console.log(count);

// bai4

// const product = { name: "Laptop", price: 1000, quantity: 10, status: 1 };

// const new_product = [];

// // duyet obj product
// for (const key in product) {
//   // lay value tu obj
//   const value = product[key];

//   new_product.push([key, value]);
// }

// console.log(new_product);

// bai 5
const products = [
  { name: "Phone", price: 500 },
  { name: "Camera", price: 300 },
  { name: "Tablet", price: 700 },
];

const input = "Tablet";

for (let index = 0; index < products.length; index++) {
  const element = products[index];

  if (element.name == input) {
    console.log(element);
    break;
  }
}
