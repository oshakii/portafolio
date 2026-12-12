const switchButton = document.querySelector(".switch-button");
const bodyEl = document.querySelector("body");
const h2El = document.querySelectorAll(".h2-main");
const h1El = document.querySelector("h1");
const h3El = document.querySelectorAll("h3");
const parrafo = document.querySelectorAll(".parrafo-main");
const navLinkEl = document.querySelector(".nav-links");
const navLinks = document.querySelector(".nav-link");
const selectNav = document.createAttribute("select");
const opotionsNav = document.createAttribute("option");
const lenguaje = document.querySelector(".lenguaje");


const screenWidth = window.innerWidth;

if (screenWidth <= 768) {
    
    h1El.textContent = "Luciano Pandolfini Desarrollador Front-End";

}


let switchColor = true;
let idiomaFlag = true;


function toggleDarkMode() {
    if (switchColor === true){
        bodyEl.style.backgroundColor = "black";
        parrafo.forEach((parrafo) => {
            parrafo.style.color = "white";
        });
        h2El.forEach((h2) => {
            h2.style.color = "white";
        });
        h1El.style.color = "white";
        h3El.forEach((h3) => {
            h3.style.color = "white";
        });
        switchButton.textContent = "Modo claro";
        switchColor = false;

    } else {
        bodyEl.style.backgroundColor = "white";
        switchButton.textContent = "Modo oscuro";
        parrafo.forEach((parrafo) => {
            parrafo.style.color = "black";
        });
        h2El.forEach((h2) => {
            h2.style.color = "black";
        });
        h1El.style.color = "black";
        h3El.forEach((h3) => {
            h3.style.color = "black";
        });
        switchColor = true;
    }
}

switchButton.addEventListener('click', toggleDarkMode);


