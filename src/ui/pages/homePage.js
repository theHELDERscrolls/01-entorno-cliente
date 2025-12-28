import { clearPage } from "../../utils/dom";

// Renderiza la página principal (home) dentro del contenedor #app
export function homeRender() {
  clearPage();
  document.querySelector("#app").innerHTML = `
    <section class="flex flex-wrap items-center justify-center gap-4 p-4 m-auto md:flex-nowrap max-w-7xl min-h-screen pt-20">

      <div class="flex flex-col flex-wrap w-full gap-8">
        <h1 class="font-bold text-sky-100 text-8xl font-pinyon">
          Sueños <span class="text-sky-400">Valenti</span>
        </h1>
        <p class="font-semibold text-sky-100 text-balance">
          Dormir bien lo cambia todo. Te ayudamos a recuperar un descanso
          profundo para que vivas con más energía, claridad y bienestar.
        </p>
        <div class="flex flex-wrap items-center justify-center sm:justify-start gap-4">
          <a
            href="/sessions"
            class="flex items-center gap-2 justify-center px-3 py-1 transition-all duration-300 ease-in-out bg-sky-400 min-w-45 rounded-xl text-sky-950 hover:bg-sky-500 hover:-translate-y-0.5"
          >
            <i class="fa-solid fa-calendar"></i>
            Agenda tu cita
          </a>
          <a
            href="/sessions"
            class="flex items-center gap-2 justify-center px-3 py-1 transition-all duration-300 ease-in-out bg-sky-800/10 border border-sky-500/10 min-w-45 rounded-xl text-sky-300 hover:bg-sky-800/25 hover:border-100/25 hover:-translate-y-0.5"
          >
            <i class="fa-solid fa-phone"></i>
            Contáctanos
          </a>
        </div>
      </div>

      <div
        class="flex items-center justify-center flex-wrap w-full gap-6 p-4 border rounded-xl bg-sky-800/10 border-sky-500/10"
      >
        <div
          class="flex flex-col items-center justify-center min-w-25 gap-4 font-semibold text-sky-400"
        >
          <i class="text-4xl fa-solid fa-cake-candles"></i>
          <span class="text-3xl">14+</span>
          <p class="font-semibold text-center text-sky-100">
            Años de experiencia
          </p>
        </div>

        <div
          class="flex flex-col items-center justify-center min-w-25 gap-4 font-semibold text-sky-400"
        >
          <i class="text-4xl fa-solid fa-bed"></i>
          <span class="text-3xl">2000+</span>
          <p class="font-semibold text-center text-sky-100">
            Sueños restaruados
          </p>
        </div>

        <div
          class="flex flex-col items-center justify-center min-w-25 gap-4 font-semibold text-sky-400"
        >
          <i class="text-4xl fa-solid fa-medal"></i>
          <span class="text-3xl">7</span>
          <p class="text-center text-sky-100">Premios ganados</p>
        </div>
      </div>
    </section>
  `;
}
