// Renderers de páginas
import { cartRender } from "./ui/pages/cartPage";
import { homeRender } from "./ui/pages/homePage";
import { sessionsRender } from "./ui/pages/sessionsPage";

// Punto de entrada: inicializa la SPA y gestiona la navegación interna (enlaces)
document.addEventListener("DOMContentLoaded", () => {
  // Mostrar pantalla inicial
  homeRender();

  // Delegación de clicks para navegación SPA (intercepta enlaces internos)
  document.addEventListener("click", (e) => {
    const link = e.target.closest("a");
    if (!link) return;

    const href = link.getAttribute("href");

    // Ignorar enlaces externos o sin href
    if (!href || !href.startsWith("/")) return;

    e.preventDefault();

    // Ruteo simple según la ruta
    switch (href) {
      case "/":
        homeRender();
        break;
      case "/sessions":
        sessionsRender();
        break;
      case "/cart":
        cartRender();
        break;
      default:
        homeRender();
    }
  });
});
