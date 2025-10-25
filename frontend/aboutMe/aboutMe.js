const learnMoreButton = document.querySelector("#learn-more-button");

learnMoreButton.addEventListener("click" , ()=>{
    console.log("hi")

    if(learnMoreButton){
        learnMoreButton.remove()
    }
    
    const credentialsExperience = document.createElement("div")
    credentialsExperience.setAttribute('id' , 'credentialsExperience')
    

})