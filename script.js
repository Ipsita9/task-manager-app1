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
