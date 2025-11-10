let Boxes = document.querySelectorAll(".box");
let containerMsg = document.querySelector(".btn_container");
let showsg = document.querySelector("p");
let newGameBtn = document.querySelector(".new_game");
let resetGameBtn = document.querySelector(".rest_btn");

let turnO = true;
Boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turnO) {
      box.innerHTML = "X";
      box.style.color = "black";
      turnO = false;
    } else {
      box.innerHTML = "O";
      box.style.color = "white";
      box.style.background = "red";
      turnO = true;
    }
    box.disabled = "true";
    Winner();
  });
});

// winning petter
const WinningPettern = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

let resetButton = () => {
  turnO = true;
  enableGame();
  containerMsg.classList.add("btn_container");
  for (let box of Boxes) {
    box.style.background = "";
  }
};

let disableGame = () => {
  for (const box of Boxes) {
    box.disabled = true;
  }
};

let enableGame = () => {
  for (const box of Boxes) {
    box.disabled = false;
    box.innerText = "";
  }
};

let showWinner = (Winner) => {
  showsg.innerHTML = `congraturation winner is ${Winner}`;
  containerMsg.classList.remove("btn_container");
  disableGame();
};

const Winner = () => {
  for (const win of WinningPettern) {
    const posVal1 = Boxes[win[0]].innerText;
    const posVal2 = Boxes[win[1]].innerText;
    const posVal3 = Boxes[win[2]].innerText;
    if ((posVal1 != "", posVal2 != "", posVal3 != "")) {
      if (posVal1 === posVal2 && posVal2 === posVal3) {
        console.log("winning", posVal1);
        showWinner(posVal1);
      }
    }
  }
};

newGameBtn.addEventListener("click", resetButton);
resetGameBtn.addEventListener("click", resetButton);
