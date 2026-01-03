let turn="Rock";
let prob=["Rock","Paper","Scissor"];
let c=Math.floor(Math.random()*3);
let computerGuess=prob[c]
const cards=document.querySelectorAll(".card");
const result=document.getElementById("result")
cards.forEach(cards => {
	cards.addEventListener("click",()=>{
		if(turn===computerGuess){
		result.textContent="You won";
		turn=computerGuess;
	}
	else{
		result.textContent="Computer Won";
		turn=computerGuess;
	}
	setTimeout(() => {
    location.reload();
  }, 1000);
	})

});
