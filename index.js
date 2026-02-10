const left = document.querySelector(".carousel__btn-prev");
const right = document.querySelector(".carousel__btn-next");
const elements = document.querySelectorAll(".list__item");
const list = document.querySelector(".list");

let active = 0;
let currentPos = 0;
const step = 164;

right.addEventListener("click", () => {
  if (active < elements.length - 1) {
    scroll(active + 1);
    moveList(-step);
  }
});

left.addEventListener("click", () => {
  if (active > 0) {
    scroll(active - 1);
    moveList(+step);
  }
});

function scroll(index) {
  elements[active].classList.remove("active");
  active = index;
  elements[active].classList.add("active");
}

function moveList(step) {
  currentPos += step;
  list.style.transform = `translateX(${currentPos}px)`;
}
