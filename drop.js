
const span = document.getElementById("span");
const list = document.getElementById("hide");

span.addEventListener("click", () => {
    list.classList.toggle("slide");
    span.classList.toggle("spin");
})