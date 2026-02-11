const names = ["Alice", "Bob", "Charlie", "David", "Eve"];

const newValue = "MindX";
const insertIndex = 3;

// thực hiện dịch chuyển từ vị trí cuối cùng của mảng tới vị trí cần chèn
for (let i = names.length - 1; i >= insertIndex; i--) {
  names[i + 1] = names[i];
}
console.log(names);
