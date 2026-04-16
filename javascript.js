let boxes = document.querySelectorAll(".box");
let rstbtn = document.querySelector(".A");
let btn = document.querySelector(".B")
let maga = document.querySelector(".maga")
let msg = document.querySelector(".msg")
let turn0 = true;

const winpatterns = [
    [0, 2, 3],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];

const resetgame = ()=>{
    turn0=true;
    enabledbox();
    maga.classList.add("hide");
}


boxes.forEach((box) =>{
    box.addEventListener("click", () => {
        
        if(turn0){
            box.innerText = "o";
            turn0 = false;
        } else {
            box.innerText = "x";
            turn0 = true;
        }
        box.disabled = true;
        checkwinner();
    });
});

const disabledbox = () =>{
    for(let box of boxes){
        box.disabled = true;
    }
}
const enabledbox = () =>{
    for(let box of boxes){
        box.disabled = false;
        box.innerText="";
    }
}

const showinner = (winner) =>{
    msg.innerText = `congratulation, winner is ${winner}`;
    maga.classList.remove("hide");
    disabledbox();
}

const checkwinner = () =>{
    for(pattern of winpatterns){
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;
        if(pos1val != ""&& pos2val !="" &&pos3val != ""){
            if(pos1val===pos2val && pos2val==pos3val){
                console.log("winner",pos1val);
                showinner(pos1val);
            }
        }
    }
}
btn.addEventListener("click", resetgame);
rstbtn.addEventListener("click", resetgame);