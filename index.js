const firstP = document.querySelector(".firstN")
const secondP = document.querySelector(".secondN")
const thirthP = document.querySelector(".thirthN")
const fourthP = document.querySelector(".fourthN")

const forma = document.querySelector("form")
const elKm = document.querySelector(".firstInput")


forma.addEventListener("submit", (e) => {
    e.preventDefault()

    const lgn = elKm.value
    firstP.textContent =  Number(lgn) / 3.6
    
    secondP.textContent =  Number(lgn) / 20.1
    thirthP.textContent =  Number(lgn) / 70
    fourthP.textContent =  Number(lgn) / 800
})