const TicTac = document.querySelector(".TicTac")
const boxes = document.querySelectorAll(".box")
const h1 = document.getElementsByTagName("h1")
const rbtn = document.getElementById("rstbtn")

let currentPlayer = "X"
let winningConditions = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
]

let count = 0;

function startGame(e) {
    if(e.target.className !== 'TicTac'){
        if(e.target.innerText === ''){
      e.target.innerText = currentPlayer;
       count++;
      winner();
   currentPlayer = (currentPlayer === "X") ? "O" : "X"
  }
  if(count === 9){
    h1[0].innerText = `Match Draw`
  }
    }  
}

TicTac.addEventListener('click', startGame)

function winner(){
    winningConditions.forEach((item) =>{
       let item0 = item[0]
       let item1 = item[1]
       let item2 = item[2]

       let val0 = boxes[item0].innerText
       let val1 = boxes[item1].innerText
       let val2 = boxes[item2].innerText

       if(val0 !== '' && val1 !== '' && val2 !== ''){
        if(val0 === val1 && val0 === val2){
            boxes[item0].classList.add("winnerClass")
            boxes[item1].classList.add("winnerClass")
            boxes[item2].classList.add("winnerClass")
            count = 0;
            h1[0].innerText = `Winner is ${val0}`;
            TicTac.removeEventListener('click',startGame);
        }
       }
    })
}

rbtn.addEventListener('dblclick',() => {
    count = 0;
    currentPlayer = 'X'
    h1[0].innerText = "Tic Tac Toe"
    boxes.forEach((item) =>{
        item.classList.remove('winnerClass')
        item.innerText = ''
    })
    TicTac.addEventListener('click', startGame)
})
