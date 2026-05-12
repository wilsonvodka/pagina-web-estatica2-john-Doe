const boton = document.querySelector('#nav-boton')

boton.addEventListener('click',() =>{
    const enlaces = document.querySelector('#nav')
    enlaces.classList.toggle('active')
    
})