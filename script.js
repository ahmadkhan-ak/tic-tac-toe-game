let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset-btn");
let newbtn = document.querySelector("#new-game");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let winSound = new Audio("win.mp3");
let drawSound = new Audio("draw.mp3");
let clickSound = new Audio("button.mp3");
let count = 0;
let turn0 = true; // playerX, Player 0
const winpatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];
boxes.forEach((box) => {
  box.addEventListener("click", () => {
    clickSound.play(); // 🔊 play click sound 
    if (turn0) {
      box.innerText = "X";
      box.classList.add("X");
      turn0 = false;
    } else {
      box.innerText = "O";
      box.classList.add("O");
      turn0 = true;
    }
    box.disabled = true;
    count++;
    checkwiner();
  });
});

const disbleboxes = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};
const enableboxes = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
    box.classList.remove("X");
    box.classList.remove("O");

  }
}; 
const checkwiner = () => {
  for (let pattern of winpatterns) {
    let pos1 = boxes[pattern[0]].innerText;
    let pos2 = boxes[pattern[1]].innerText;
    let pos3 = boxes[pattern[2]].innerText;
    if (pos1 !== "" && pos1 === pos2 && pos2 === pos3) {
      showWinner(pos1);
      return;
    }
  }
  if (count === 9) {
    showdraw();
  }
};
const showWinner = (winner) => {
  let loser = winner === "X" ? "O" : "X";
  msg.innerHTML = `winner: ${winner}🎉  Loser: ${loser}😢`;
  msgcontainer.classList.remove("hide");
  disbleboxes();
    winSound.play();   // 🔊 play win sound
};
const showdraw = () => {
  msg.innerHTML = "Game is Draw 🤝";
  msgcontainer.classList.remove("hide");
  disbleboxes();
   drawSound.play();   // 🔊 play draw sound
};
const resetgame = () => {
  turn0 = true;
  count = 0;
  enableboxes();
  resetbtn.classList.toggle("active-btn");
  newbtn.classList.toggle("active-btn");
  msgcontainer.classList.add("hide");
};
resetbtn.addEventListener("click", resetgame);
newbtn.addEventListener("click", resetgame);
