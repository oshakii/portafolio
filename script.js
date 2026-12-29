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
const yearEl = document.querySelector(".year");

const screenWidth = window.innerWidth;   

if (screenWidth <= 768) {
    h1El.textContent = "Luciano Pandolfini Desarrollador Front-End";
}

yearEl.textContent = String(new Date().getFullYear());

