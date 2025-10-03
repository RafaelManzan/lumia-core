const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", () => {
    menuBtn.classList.toggle("active"); // vira X
    menu.classList.toggle("active");   // mostra/esconde menu
});
