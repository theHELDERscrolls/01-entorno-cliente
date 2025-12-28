import { getCart } from "../../cart/cart";
import { clearPage } from "../../utils/dom";

// Renderiza la página de carrito y prepara renderizado y el formulario
export function cartRender() {
  clearPage();

  document.querySelector("#app").innerHTML = `
    <section class="flex flex-col gap-4 p-4 pt-28 items-center justify-center m-auto max-w-7xl min-h-screen">

      <h2 class="text-7xl font-bold text-center font-pinyon">
        Tu <span class="text-sky-400">Carrito</span>
      </h2>

      <div class="grid w-full gap-10 md:grid-cols-2">

        <div class="flex flex-col gap-4 p-4 border rounded-xl border-sky-500/10 bg-sky-800/10">
          <h3 class="text-3xl font-bold font-pinyon">
            Sesiones seleccionadas
          </h3>

          <div class="flex flex-col gap-3">

            <div class="flex justify-between pb-2 text-sm font-bold text-sky-400 border-b border-sky-500/20">
              <span>Sesión</span>
              <span>Precio</span>
            </div>

            <div id="cart-items" class="flex flex-col gap-2"></div>

            <div class="flex justify-between pt-4 mt-4 text-lg font-bold border-t border-sky-500/20">
              <span>Total</span>
              <span id="cart-total" class="text-sky-400">0 €</span>
            </div>
          </div>
        </div>

        <form
          id="checkout-form"
          class="flex flex-col gap-4 p-4 border rounded-xl border-sky-500/10 bg-sky-800/10"
        >
          <h3 class="text-3xl font-bold font-pinyon">
            Datos de la solicitud
          </h3>

          <div class="flex flex-col gap-1">
            <label class="text-sm font-semibold text-sky-300">
              Nombre completo
            </label>
            <input
              type="text"
              required
              placeholder="Tu nombre"
              class="px-4 py-2 rounded-xl bg-neutral-900 border border-sky-500/10 focus:outline-none focus:border-sky-400 transition-all ease-in-out duration-300"
            />
          </div>

          <div class="flex flex-col gap-1">
            <label class="text-sm font-semibold text-sky-300">
              Fecha deseada
            </label>
            <input
              type="date"
              required
              class="px-4 py-2 rounded-xl bg-neutral-900 border border-sky-500/10 focus:outline-none focus:border-sky-400 transition-all ease-in-out duration-300"
            />
          </div>

          <div class="flex flex-col gap-1">
            <label class="text-sm font-semibold text-sky-300">
              Comentarios (opcional)
            </label>
            <textarea
              rows="3"
              placeholder="¿Algo que debamos saber?"
              class="px-4 py-2 rounded-xl bg-neutral-900 border border-sky-500/10 focus:outline-none focus:border-sky-400 transition-all ease-in-out duration-300 resize-none"
            ></textarea>
          </div>

          <button
            type="submit"
            id="submit-order"
            class="flex items-center justify-center gap-2 px-4 py-3 font-bold transition-all rounded-xl bg-sky-400 text-sky-950 hover:bg-sky-500"
            data-state="idle"
          >
            <i class="fa-solid fa-paper-plane"></i>
            Enviar solicitud
          </button>
        </form>
      </div>
    </section>
  `;
  renderCartItems();
  initCheckoutForm();
}

// Renderiza los items del carrito y actualiza el total mostrado
function renderCartItems() {
  const cartItemsContainer = document.querySelector("#cart-items");
  const totalEl = document.querySelector("#cart-total");

  const cart = getCart();
  cartItemsContainer.innerHTML = "";

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <p class="text-center text-sky-300">
        No has añadido ninguna sesión todavía.
      </p>
    `;
    totalEl.textContent = "0 €";
    return;
  }

  let total = 0;

  cart.forEach((session) => {
    total += Number(session.precio);

    const item = document.createElement("div");
    item.className = "flex justify-between text-sky-100";

    item.innerHTML = `
      <span class="truncate">${session.nombre}</span>
      <span>${session.precio} €</span>
    `;

    cartItemsContainer.appendChild(item);
  });

  totalEl.textContent = `${total} €`;
}

// Maneja el envío del formulario de checkout (simula envío y limpia carrito)
function initCheckoutForm() {
  const form = document.querySelector("#checkout-form");
  const submitBtn = document.querySelector("#submit-order");

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    submitBtn.dataset.state = "loading";
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <i class="fa-solid fa-spinner fa-spin"></i>
      Enviando...
    `;

    setTimeout(() => {
      localStorage.removeItem("cart_sessions");

      form.reset();

      submitBtn.dataset.state = "success";
      submitBtn.innerHTML = `
        <i class="fa-solid fa-check"></i>
        Solicitud enviada
      `;
      submitBtn.classList.remove("bg-sky-400", "hover:bg-sky-500");
      submitBtn.classList.add("bg-emerald-500", "text-emerald-950");

      renderCartItems();
    }, 1500);
  });
}
