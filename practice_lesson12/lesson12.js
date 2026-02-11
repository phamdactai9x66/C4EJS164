const inputText = document.querySelector(".inputText");
const btn = document.querySelector(".btnClick");
const content = document.querySelector(".content");

let list_task = [];

// step 1 lang nghe event click cua btn btnClick
// step 2 lu gia tri vua nhap vao 1 cai arr
// step 3 hien thi data tu arr len man hinh

btn.addEventListener("click", () => {
  //   lay gai tri trong o input
  const value = inputText.value;

  list_task.push(value);

  let listTaskHTML = "";

  //   convert data tu arr to html
  for (let index = 0; index < list_task.length; index++) {
    const element = list_task[index];

    listTaskHTML += `
        <div>
            <li>${element}</li>
        </div>
    `;
  }
  localStorage.setItem("data", JSON.stringify(list_task));

  content.innerHTML = listTaskHTML;
});
