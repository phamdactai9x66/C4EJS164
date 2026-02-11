for (let i = 1; i <= 10; i++) {
  if (i == 5) {
    continue; // Bỏ qua lần lặp khi i bằng 5 - tức sẽ bỏ qua, đến tiếp lần lập thứ 6
  }
  console.log(i); // In ra các giá trị từ 1 đến 10, trừ 5
}
