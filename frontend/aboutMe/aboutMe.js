const learnMoreButton = document.querySelector("#learn-more-button");
const rowTwo= document.querySelector(".row-two")
const learnMoreButtonTwo = document.querySelector("#learn-more-button-two")
const rowThree = document.querySelector(".row-three")

learnMoreButton.addEventListener("click" , ()=>{

    rowTwo.style.opacity = 1;
    learnMoreButton.style.opacity = 0;
    learnMoreButtonTwo.style.opacity = 1;
})

learnMoreButtonTwo.addEventListener("click" , ()=>{

    // remove button
    learnMoreButtonTwo.style.opacity = 0;
    rowThree.style.opacity = 1;





})