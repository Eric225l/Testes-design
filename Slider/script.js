const cardsInfo = document.querySelector(".cards-info")
const buttonsNavigate = document.querySelectorAll(".button-navigate");

const leftButton = buttonsNavigate[0];
const rightButton = buttonsNavigate[1];

rightButton.addEventListener("click", ()=>{
    cardsInfo.scrollLeft += 330;
})

leftButton.addEventListener("click", ()=>{
    cardsInfo.scrollLeft -= 330;
})