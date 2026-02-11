// bai 1

function calculate(a, b, x) {
  return a * x + b;
}

console.log(calculate(3, 4, 5));

// bai 2

// function bai2(width, length) {
//   return 2 * (width + length);
// }

// console.log(bai2(10, 15));

//Cau 2:
function tinhchuvi(width, length) {
  const result = (width + length) * 2;
  return result;
}

// function bai3(r) {
//   // cong thuc
//   const num = Math.PI * Math.pow(r, 2);

//   // lam cut decimal
//   const formatNum = num.toFixed(2);

//   // convert from string to number
//   return Number.parseFloat(formatNum);
// }

function dientich(r) {
  //cong thuc
  const result = Math.PI * Math.pow(r, 2);
  // //lam cut decimal
  const formatNum = result.toFixed(2);
  // //convert from string to number
  return Number.parseFloat(formatNum);
}

console.log(dientich(5));

// bai 4

// const bai4 = (n) => {
//   // Số nguyên tố là số > 1 và chỉ chia hết cho 1 và chính nó.
//   //   Nếu tìm thấy số nào chia hết thì không phải số nguyên tố.
//   if (n < 2) return false;

//   for (let i = 2; i <= Math.sqrt(n); i++) {
//     if (n % i === 0) return false;
//   }

//   return true;
// };

function bai5(...args) {
  let total = 0;

  for (let i = 0; i < args.length; i++) {
    const value = args[i];

    total = total + value;
  }

  return total;
}

// const bai6 = (start, end) => {
//   let total = 0;

//   for (let index = start; index <= end; index++) {
//     total += index;
//   }

//   return total;
// };

// console.log(bai6(5, 10));
