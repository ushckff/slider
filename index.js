const left = document.querySelector(".carousel__btn-prev");
const right = document.querySelector(".carousel__btn-next");
const elements = document.querySelectorAll(".list__item");
const list = document.querySelector(".list");

let active = 1;
let currentPos = 0;
const step = 164;

right.addEventListener("click", () => {
  if (active < elements.length - 2) {
    elements[active].classList.remove("active");
    active += 1;
    elements[active].classList.add("active");
    moveList(-step);
  }
});

left.addEventListener("click", () => {
  if (active > 1) {
    elements[active].classList.remove("active");
    active -= 1;
    elements[active].classList.add("active");
    moveList(+step);
  }
});

function moveList(move_step) {
  currentPos += move_step;
  list.style.transform = `translateX(${currentPos}px)`;
}
