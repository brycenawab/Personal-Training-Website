const learnMoreButton = document.querySelector("#learn-more-button");
const rowTwo= document.querySelector(".row-two")
const learnMoreButtonTwo = document.querySelector("#learn-more-button-two")
const rowThree = document.querySelector(".row-three")

learnMoreButton.addEventListener("click" , ()=>{

    rowTwo.classList.add('row-two-active');
    learnMoreButton.style.opacity = 0;
    learnMoreButtonTwo.style.opacity = 1;
})

learnMoreButtonTwo.addEventListener("click" , ()=>{

    // remove button
    learnMoreButtonTwo.style.opacity = 0;
    rowThree.classList.add('row-three-active');





})