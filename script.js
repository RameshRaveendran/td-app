

const addBtn = document.getElementById('addBtn');
const list = document.getElementById('todoInput')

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

  Swal.fire({
    icon: "success",
    title: "You Entered",
    text: value,
  });
});



