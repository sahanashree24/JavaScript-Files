var cmenu = document.querySelector(".context-menu")
var pageBody = document.querySelector('body');
var cbtn = document.querySelector('.cls')

// 
pageBody.addEventListener('contextmenu', (event) => {
    event.preventDefault();
     console.log(`x = ${event.clientX}px and y =${event.clientY}px`)

     cmenu.style.left = `${event.clientX}px`;
     cmenu.style.top = `${event.clientY}px`;

     cmenu.classList.add("active")
});

cbtn.addEventListener("click", function(){
    cmenu.classList.remove("active")
});