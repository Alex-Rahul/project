let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset-button");
let newGameBtn=document.querySelector("#new-btn");
let msgContainer= document.querySelector(".msg-container");
let msg=document.querySelector("#msg");



let turnO= true;//player x, player o.

const winpatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
];

const resetGame=()=>{
     turnO = true;
     enabled();
     msgContainer.classList.add("hide");
};

//condtion of game
boxes.forEach((box)=>{
    box.addEventListener("click", ()=>{
        if(turnO === true){
        box.innerText="O";
        console.log("Box was 'O' Clicked");
        turnO = false;
        } else {
            box.innerText = "X";
            console.log("Box was 'X' Clicked");
            turnO = true;
        }
        box.disabled = true;//BUTTON DIASBLED OR DOESNT REPEAT.

        checkwinner();
   });
});


const disabled=()=>{
    for(let box of boxes){
       box.disabled = true;
    }
};
const enabled=()=>{
    for(let box of boxes){
       box.disabled = false;
       box.innerText = "";
    }
};


const showWinner=(winner)=>{
    msg.innerText = `Congratulaion, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disabled();
};
const checkwinner =()=>{
      for(let pattern of winpatterns){
    //     console.log(pattern[0],pattern[1],pattern[2]);
    //     console.log(boxes[pattern[0]].innerText,boxes[pattern[1]].innerText,boxes[pattern[2]].innerText);
    //   };

      let poss1val=boxes[pattern[0]].innerText;
      let poss2val=boxes[pattern[1]].innerText;
      let poss3val=boxes[pattern[2]].innerText;

      if(poss1val != "" && poss2val != "" && poss3val != "") {
           if(poss1val === poss2val && poss2val === poss3val){
            console.log("winner.", poss1val);
            disabled();
            showWinner(poss1val);
           }
      }
     }
};

newGameBtn.addEventListener("click", resetGame);
resetbtn.addEventListener("click", resetGame);
