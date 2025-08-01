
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
