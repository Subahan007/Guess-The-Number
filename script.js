'use strict'
let score = 20;
let highscore = 0;

document.querySelector(".check").addEventListener("click", function () {

   //  console.log("clicked")

   const UserInput = Number(document.querySelector(".Userinput").value);

   //   console.log(UserInput);

   console.log("computer", computerGuess);
   console.log("user", UserInput);

   if (UserInput === 0) {
      document.querySelector(".message").textContent = "NO NUM..";
   }
   else if (UserInput < computerGuess) {
      document.querySelector(".message").textContent = "Too Low...📉"

      score--;
      // score = score -1;
      // score-= 1;
      document.querySelector(".score").textContent = score;
      //  score--; it going - numbers  also
   }
   else if (UserInput > computerGuess) {
       document.querySelector(".message").textContent = "Too High...📈"

      score--;

      document.querySelector(".score").textContent = score;
      //  by keeping the both values as same as (<) in this (>) also. it start from score:19 not from  score:20
   }

   else if (UserInput === computerGuess) {
      document.querySelector(".message").textContent = "Your Guess is right...🫱🏻‍🫲🏻"
      document.querySelector(".box").textContent = computerGuess;
      document.querySelector(".box").style.width = "12rem";
      document.querySelector("body").style.backgroundColor = "#60b347";

      if (highscore < score) {

         highscore = score;

         document.querySelector(".highscore").textContent = score;

      }

   }

   // again button

   document.querySelector(".again").addEventListener("click", () => {

      document.querySelector(".Userinput").value = "";

      score = 20;

      document.querySelector(".score").textContent = score;

      document.querySelector(".message").textContent = "start Guess!";

      document.querySelector(".box").style.width = "10rem";
      document.querySelector(".box").textContent = "?";
      document.querySelector("body").style.backgroundColor = "#222";

      //   without refreshing the page to change number we write this 

      computerGuess = randNumber();


   })


});

// computer random number
let computerGuess;

function randNumber() {

   computerGuess = Math.trunc(Math.random() * 20 + 1);
}
randNumber();




