// Limpia el contenido principal de la SPA
export function clearPage() {
  document.querySelector("#app").innerHTML = "";
}

// Controles del menú mobile: alterna la visibilidad y el overflow del body
const menuBtn = document.querySelector("#menu-btn");
const mobileMenu = document.querySelector("#mobile-menu");

menuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("translate-x-full");
  document.body.classList.toggle("overflow-hidden");
});

// Cerrar menú al hacer click en un enlace
mobileMenu.addEventListener("click", (e) => {
  if (e.target.closest("a")) {
    mobileMenu.classList.add("translate-x-full");
    document.body.classList.remove("overflow-hidden");
  }
});

// Ajustes al redimensionar la ventana: reset de estado del menú
window.addEventListener("resize", () => {
  if (window.innerWidth >= 768) {
    mobileMenu.classList.remove("translate-x-full");
    document.body.classList.remove("overflow-hidden");
  } else {
    mobileMenu.classList.add("translate-x-full");
  }
});
