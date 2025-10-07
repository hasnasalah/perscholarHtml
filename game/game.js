//const prompt = require("prompt-sync")(); for vs code use only
 const choice=["Rock","Scissors","Paper"]
let humanScore=0;
 let computerScore=0;
 let maxRound=3
 let round=0;
  let result="";
 
function getComputerChoice(){
let choiceCom= Math.floor(Math.random()*choice.length);
return choice[choiceCom]
}

// function humanChoice(){
// let answer=prompt("Enter Your choice:")
// return answer.toLowerCase();
// }
function playRound(human){

  let computerChoice=getComputerChoice();
if (human===computerChoice)
    return result="It's A Tie!!";
else if ((human===choice[0] && computerChoice===choice[2])|| (human===choice[0] && computerChoice===choice[1])
    ||(human===choice[1] && computerChoice===choice[0])||(human===choice[2] && computerChoice===choice[1]))
{
    computerScore+=1;//computer wins
    return result =" You Lose Please Try Again!!"
}
else if( (human===choice[1] && computerChoice===choice[2])|| (human===choice[2] && computerChoice===choice[0])||
 (human===choice[0] && computerChoice===choice[1]))
{
     humanScore+=1;//human wins

      return result="You Win !!";
    }
    
}
function playGame(human){
        playRound(human);
   
        document.getElementById("result").textContent=result;
        document.getElementById("score").textContent="your score: "+humanScore+" Computer Score: "+computerScore;
        round++
        if (humanScore>computerScore){
             
            if(round===maxRound)
            {
           document.getElementById("gameOver").textContent = "Game Over! You Win The Game!!";
           setTimeout(()=>{
            document.getElementById("gameOver").textContent = "";
           round=0
           humanScore=0
           computerScore=0
            document.getElementById("result").textContent="";
            document.getElementById("score").textContent="your score: "+humanScore+" Computer Score: "+computerScore;
                },2000)
            }
            }
          
        else if (humanScore===computerScore)
        {   
            if(round===maxRound){
                document.getElementById("gameOver").textContent = "Game Over! It's A Tie!!";
                setTimeout(()=>{
                   document.getElementById("gameOver").textContent = "";
                   round=0
                   humanScore=0
                   computerScore=0
                   document.getElementById("result").textContent="";
                   document.getElementById("score").textContent="your score: "+humanScore+" Computer Score: "+computerScore;
                },2000)
                
          
       
            } 
        }
        else
        {
          if(round===maxRound){
            document.getElementById("gameOver").textContent = "Game Over! It's A Tie!!";
            setTimeout(()=>{
              document.getElementById("gameOver").textContent = "";
             round=0
            humanScore=0
           computerScore=0
            document.getElementById("result").textContent="";
            document.getElementById("score").textContent="your score: "+humanScore+" Computer Score: "+computerScore;
            },2000)
        }
    
        }
    }
         


playGame(human)








