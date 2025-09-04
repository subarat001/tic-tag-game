let boxes = document.querySelectorAll(".top");
let resetbtn = document.querySelector(".reset-button");
let newgamebtn = document.querySelector(".new-game");
let msgcontainer = document.querySelector(".msg-container");
let msg1 = document.querySelector("#msg");

let turnO = true;

let WinPartens = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const disablebtns = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};

const enablebtns = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
  }
};

boxes.forEach((top) => {
  top.addEventListener("click", () => {
    if (turnO) {
      top.innerText = "O";
      turnO = false;
    } else {
      top.innerText = "X";
      turnO = true;
    }
    top.disabled = true;

    checkWinner();
  });
});

const showwinner = (winner) => {
  msg1.innerText = `congratulation , the winner is ${winner}`;
  newgamebtn.classList.remove("hide");
  msgcontainer.classList.remove("hide");
  disablebtns();
};

const checkWinner = () => {
  for (let pattern of WinPartens) {
    let pos1 = boxes[pattern[0]].innerText;
    let pos2 = boxes[pattern[1]].innerText;
    let pos3 = boxes[pattern[2]].innerText;

    if (pos1 != "" && pos2 != "" && pos3 != "") {
      if (pos1 === pos2 && pos2 === pos3) {
        showwinner(pos1);
      }
    }
  }
};

const resetgame = () => {
  turnO = true;
  enablebtns();
  newgamebtn.classList.add("hide");
  msgcontainer.classList.add("hide");
};

newgamebtn.addEventListener("click", resetgame);
resetbtn.addEventListener("click", resetgame);
