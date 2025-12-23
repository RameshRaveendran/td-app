

const addBtn = document.getElementById('addBtn');
const list = document.getElementById('todoInput')
const listContainer = document.getElementById('todoList');

addBtn.addEventListener("click", () => {
  const value = list.value.trim();

  if (value === "") {
    Swal.fire({
      icon: "error",
      title: "Empty Input",
      text: "Please enter something!",
    });
    return;
  }
    console.log(value)
    let li = document.createElement('li');
    li.innerHTML = addBtn.value;
    listContainer.appendChild(li);
//   Swal.fire({
//     icon: "success",
//     title: "You Entered",
//     text: value,
//   });
});



