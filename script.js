
const button = document.querySelectorAll('.buttom')
const color = document.querySelector('body')

button.forEach(function(buttom){
  buttom.addEventListener('click',function(e){
    console.log(e)
    console.log(e.target)
    if(e.target.id === "red"){
      color.style.backgroundColor = "red"
    }
    else if(e.target.id === 'blue'){
      color.style.backgroundColor = 'blue'
    } 
    else if(e.target.id === 'green'){
      color.style.backgroundColor = 'green'
    }
    else if(e.target.id === 'yellow'){
      color.style.backgroundColor = 'yellow'
    }
  })
})

const form = document.querySelector('form')
form.addEventListener('submit', function(e){
  e.preventDefault();
  const height = parseInt(document.querySelector('#height').value)
  const weight = parseInt(document.querySelector('#weight').value)
  const result = document.querySelector('#results')
  
  if(height === '' || height < 0 || isNaN(height)){
    result.innerHTML = "Please give a valid height"
  } else if(weight === '' || weight < 0 || isNaN(weight)){
    result.innerHTML = "Please give a valid weight"
  } else {
    const bmi = (weight/((height*height)/10000)).toFixed(2)
    result.innerHTML = `<span>${bmi}</span>`
    
    if(bmi < 18.6){
      result.innerHTML += `<br><span>Under normal weight</span>`
    } else if(bmi >= 18.6 && bmi < 24.9){
      result.innerHTML += `<br><span>Normal weight</span>`
    } else {
      result.innerHTML += `<br><span>Over weight</span>`
    }
  }
})
 const time = document.querySelector('#time')
setInterval(function(){
  const date = new Date()
  time.innerHTML = date.toLocaleTimeString()
}, 1000);

const Randomnumber=parseInt(Math.random()* 100 +1);
const submit= document.querySelector('#submit');
const guessField= document.querySelector('#guessField');
const guessSlot= document.querySelector('.guesses');
const remaining= document.querySelector('.lastResult');
const LoworHi= document.querySelector('.LoworHi');
const startOver=document.querySelector('.resultParas');
 const p=document.createElement('p');
 let preguess=[];
let guessCount=1;
let playGame=true;
 if(playGame){
   submit.addEventListener(function(e){
     e.preventDefault();
     const guess=parseInt(guessField.value);
     console.log("guess")
     validateGuess(guess);
     
   })
 }
function validateGuess(guess){
  if(isNaN(guess)){
    alert("please enter a valid number");
  }else if(guess <1){
    alert("please enter a number more than 1");
  }else if(guess > 100){
    alert("please enter a number less than 100");
  }else{
    preguess.push(guess;)
    if(guessCount===11){
      displayGuess(guess);
      displayMessage(`Game over. Random number was ${Randomnumber}`);
      endGame();
    }else{
      displayGuess(guess);
      cheackGuess(guess);
      
      
    }
  }
}
function cheackGuess(guess){
  if(guess===Randomnumber){
    displayMessage('you guessed it write')
    endGame();
  }else if(guess <Randomnumber)
  {
    displayMessage('number is too low')
  }else if(guess > Randomnumber){
    displayMessage('number is too hight')
  }
}
function displayGuess(guess){
  userInput.value=''
  guessSlot.innerHTML += '$(guess)  ';
  numGuess++;
  remaining.innerHtml='${11-numGuess}';
  
  
}
function displayMessage(message){
  LoworHi.innerHtml='<h1>${message}</h1>'
  
  
}
function endGame(){
  userInput.value='';
  userInput.setAttribute('disabled' ,'');
  p.classList.add('button');
  p.innerHTML='<h2 id="newGame">Start new Game</h2>';
  startOver.appendChild(p);
  playGame=false;
  newGame();
  
  
}
function newGame(){
  const newGameButton=document.querySelector('#newGame');
  newGameButton.addEventListener('click',function(e){
    Randomnumber=parseInt(Math.random()*100+1);
    preguess=[];
    numGuess=1;
    guessSlot.innerHTML='';
    remaining.innerHTML='${11-numGuess}';
    userInput.removeAttribute('disabled');
    startOver.removeChild(p);
    playGame=true;
  })
}
  


