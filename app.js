const increment = document.querySelector("#incNum");
const decrement = document.querySelector("#decNum");
const reset = document.querySelector("#resNum");
const input = document.querySelector(".input");

let counter = 0;
function counterApp() {
  input.textContent = counter;

  //   if (counter > 0) {
  //     input.style.color = "green";
  //   } else if (counter < 0) {
  //     input.style.color = "red";
  //   } else {
  //     input.style.color = "black";
  //   }

  input.classList.toggle("green", counter > 0);
  input.classList.toggle("red", counter < 0);
  input.classList.toggle("black", (counter === 0));
}

increment.addEventListener("click", () => {
  counter++;
  counterApp();
});

decrement.addEventListener("click", () => {
  counter--;
  counterApp();
});

reset.addEventListener("click", () => {
  counter = 0;
  counterApp();
});
