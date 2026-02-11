const names = ["Alice", "Bob", "Charlie", "David", "Eve"];

const researchValue = "Bob";
for (let i = 0; i < names.length; i++) {
  console.log(names[i]);

  if (names[i] === researchValue) {
    console.log(`${researchValue} tồn tại!`);
    break;
  }
}
