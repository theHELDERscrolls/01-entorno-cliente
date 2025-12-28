import { getSessions } from "../../api/sessionsApi";
import { addToCart, isInCart } from "../../cart/cart";
import { clearPage } from "../../utils/dom";

// Renderiza la lista de sesiones y prepara los botones para añadir al carrito
export async function sessionsRender() {
  clearPage();

  const sessions = await getSessions();

  document.querySelector("#app").innerHTML = `
    <section class="flex flex-col items-center pt-20 justify-center gap-4 p-4 m-auto max-w-7xl min-h-screen">
      <h2 class="font-bold text-7xl font-pinyon">
        Nuestros <span class="text-sky-400">Servicios</span>
      </h2>

      <article id="sessions-container"
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        ${sessions.map(sessionCard).join("")}
      </article>
    </section>
  `;

  syncCartButtons();
  initCartEvents(sessions);
}

// Genera el HTML para una tarjeta de sesión individual
export function sessionCard(session) {
  const added = isInCart(session.id);

  return `
    <div class="flex flex-col items-start justify-between gap-4 p-4 border-l-2 rounded-xl w-74 h-88 border-sky-400 bg-linear-to-r from-sky-800/10 to-transparent">
      <div class="flex items-start justify-start gap-4 flex-col">
        <i class="text-xl ${session.icono} text-sky-400"></i>
        <h3 class="text-3xl font-bold font-pinyon">
          ${session.nombre}
        </h3>
        <p class="font-semibold text-balance text-sky-100">
          ${session.descripcion}
        </p>
        <span class="font-bold text-sky-400 text-lg">
          ${session.precio} $
        </span>
      </div>

      <button
        data-id="${session.id}"
        data-added="${added}"
        class="add-to-cart-btn flex font-bold w-full gap-2 items-center justify-center px-3 py-2 transition-all duration-300 ease-in-out rounded-xl min-w-25"
      ></button>
    </div>
  `;
}

// Inicializa eventos de añadir al carrito en el contenedor de sesiones
function initCartEvents(sessions) {
  const container = document.querySelector("#sessions-container");

  container.addEventListener("click", (e) => {
    const btn = e.target.closest(".add-to-cart-btn");
    if (!btn) return;

    const id = Number(btn.dataset.id);
    if (isInCart(id)) return;

    const session = sessions.find((s) => s.id === id);
    addToCart(session);

    btn.dataset.added = "true";
    updateAddButton(btn, true);
  });
}

// Sincroniza el estado visual de los botones "Añadir" según el carrito
function syncCartButtons() {
  document.querySelectorAll(".add-to-cart-btn").forEach((btn) => {
    const added = btn.dataset.added === "true";
    updateAddButton(btn, added);
  });
}

// Actualiza la apariencia del botón según si la sesión está añadida
function updateAddButton(btn, added) {
  btn.innerHTML = added
    ? `<i class="fa-solid fa-check"></i> Añadido`
    : `<i class="fa-solid fa-plus"></i> Añadir`;

  btn.classList.remove(
    "bg-sky-400",
    "text-sky-950",
    "hover:bg-sky-500",
    "hover:-translate-y-0.5",
    "bg-emerald-500",
    "text-emerald-950",
    "cursor-default"
  );

  if (added) {
    btn.classList.add("bg-sky-500/10", "text-sky-300", "cursor-default");
  } else {
    btn.classList.add(
      "bg-sky-400",
      "text-sky-950",
      "hover:bg-sky-500",
      "hover:-translate-y-0.5"
    );
  }
}
