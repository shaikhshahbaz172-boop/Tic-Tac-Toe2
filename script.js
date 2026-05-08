let boxes = document.querySelectorAll(".box");
let restBtn = document.querySelector(".reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true;

const winPatterns = [
    [0,1,2],
    [0,3,6], 
    [0,4,8],
    [1,4,7],    
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

const resetGame = () => {
    turnO = true;
    enableBoxes ();
    msgContainer.classList.add("hide");
};

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if(turnO){
            box.innerText = "O";
            box.classList.add("o-color");
            turnO = false;
        }else{
            box.innerText = "X";
            box.classList.add("x-color"); 
            turnO = true;
        }
        box.disabled = true;

        checWinner();
    });
});

const disableBoxes = () => {
    for(let box of boxes) {
        box.disabled = true;
    }
};
const enableBoxes = () => {
    for(let box of boxes) {
        box.disabled = false;
        box.innerText = "";
        box.classList.remove("o-color", "x-color");
    }
};

const showWinner = (Winner) => {
    msg.innerText = `Congratulation
     Winner is ${Winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes ();
};

const checWinner = () => {
    let isWinner = false;

    for (let pattern of winPatterns) {
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if (pos1Val !== "" && pos2Val !== "" && pos3Val !== "") {
            if (pos1Val === pos2Val && pos2Val === pos3Val) {
                showWinner(pos1Val);
                isWinner = true;
                break;
            }
        }
    }

    // Agar winner nahi hai to draw check karo
    if (!isWinner) {
        let allFilled = true;
        for (let box of boxes) {
            if (box.innerText === "") {
                allFilled = false;
                break;
            }
        }

        if (allFilled) {
            msg.innerText = "Match Draw!";
            msgContainer.classList.remove("hide");
            disableBoxes();
        }
    }
};

newGameBtn.addEventListener("click", resetGame);
restBtn.addEventListener("click", resetGame);

