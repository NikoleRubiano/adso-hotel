<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";

import fotoHotel from "../../assets/images/foto-hotel.jpeg";

import imgAireSuite from "../../assets/images/rooms/aire-acondicionado-suite.jpg";
import imgAireDoble from "../../assets/images/rooms/aire-cama-doble.jpg";
import imgAireSencilla from "../../assets/images/rooms/aire-cama-sencilla.jpg";

import imgBanoCabana from "../../assets/images/rooms/baño-cabaña.jpg";
import imgBanoSencilla from "../../assets/images/rooms/baño-cama-sencilla.jpg";
import imgBanoSuite from "../../assets/images/rooms/baño-suite.jpg";

import imgCamaCabana from "../../assets/images/rooms/cama-cabaña.jpg";
import imgCamaDoble from "../../assets/images/rooms/cama-doble-.jpg";
import imgCamaSencilla from "../../assets/images/rooms/cama-sencilla.jpg";
import imgCamaPresidencial from "../../assets/images/rooms/cama-suite-presidencial.jpg";
import imgCamaSuite from "../../assets/images/rooms/cama-suite.jpg";

import imgFamiliar from "../../assets/images/rooms/habitacio-familiar.jpg";
import imgJacuzzi from "../../assets/images/rooms/jacussi.jpg";
import imgMinibar from "../../assets/images/rooms/minibar.jpg";
import imgMinibar2 from "../../assets/images/rooms/minibar2.jpg";

import imgSalaPresidencial from "../../assets/images/rooms/sala-suite-presidencial.jpg";
import imgSalaSuite from "../../assets/images/rooms/sala-suite.jpg";

import imgTvCabana from "../../assets/images/rooms/televisor-cabaña.jpg";
import imgTvDoble from "../../assets/images/rooms/televisor-cama-doble.jpg";
import imgTvSencilla from "../../assets/images/rooms/televisor-cama-sencilla.jpg";
import imgTvSuite from "../../assets/images/rooms/televisor-suite.jpg";

import imgVistaCabana from "../../assets/images/rooms/vista-cabaña-naturaleza.jpg";

const router = useRouter();

// Comodidades con su icono (Font Awesome)
const aire = { icono: "fa-snowflake", texto: "Aire acondicionado" };
const tv = { icono: "fa-tv", texto: "Televisor" };
const bano = { icono: "fa-bath", texto: "Baño" };
const minibar = { icono: "fa-martini-glass", texto: "Minibar" };

const bloquesExperiencia = [
  {
    icono: "fa-heart",
    titulo: "Una experiencia pensada para ti",
    descripcion:
      "Cada detalle está cuidado para que descanses sin afanes, ya sea que viajes solo, en pareja, en familia o por trabajo.",
  },
  {
    icono: "fa-star",
    titulo: "¿Por qué elegirnos?",
    descripcion:
      "Combinamos espacios limpios y acogedores, atención cercana y variedad de ambientes para que encuentres justo lo que buscas.",
  },
  {
    icono: "fa-compass",
    titulo: "Comodidad a tu medida",
    descripcion:
      "Desde habitaciones prácticas y frescas hasta suites y cabañas rodeadas de calma, cada opción tiene su propio encanto.",
  },
];

const roomTypes = [
  {
    id: "estandar",
    nombre: "Estándar",
    etiqueta: "Práctica",
    icono: "fa-bed",
    resumen: "Cómoda y sencilla, ideal para descansar.",
    detalle:
      "Habitación sencilla cómoda con cama individual, aire acondicionado, televisor y baño privado.",
    comodidades: [{ icono: "fa-bed", texto: "Cama sencilla" }, aire, tv, bano],
    galeria: [
      { src: imgCamaSencilla, etiqueta: "Cama sencilla" },
      { src: imgTvSencilla, etiqueta: "Televisor" },
      { src: imgAireSencilla, etiqueta: "Aire acondicionado" },
      { src: imgBanoSencilla, etiqueta: "Baño" },
    ],
  },
  {
    id: "doble",
    nombre: "Doble",
    etiqueta: "Para dos",
    icono: "fa-user-group",
    resumen: "Cama doble o dos camas para compartir.",
    detalle:
      "Habitación para dos personas con cama doble o dos camas, aire acondicionado y televisor.",
    comodidades: [{ icono: "fa-bed", texto: "Cama doble o dos" }, aire, tv],
    galeria: [
      { src: imgCamaDoble, etiqueta: "Habitación doble" },
      { src: imgTvDoble, etiqueta: "Televisor" },
      { src: imgAireDoble, etiqueta: "Aire acondicionado" },
      { src: imgBanoSencilla, etiqueta: "Baño" },
    ],
  },
  {
    id: "suite",
    nombre: "Suite",
    etiqueta: "Amplia",
    icono: "fa-couch",
    resumen: "Dormitorio y sala amplia para mayor comodidad.",
    detalle:
      "Espacio amplio con sala privada, minibar, aire acondicionado, televisor y baño tipo suite.",
    comodidades: [{ icono: "fa-couch", texto: "Sala privada" }, minibar, aire, tv, bano],
    galeria: [
      { src: imgCamaSuite, etiqueta: "Suite" },
      { src: imgSalaSuite, etiqueta: "Sala" },
      { src: imgMinibar, etiqueta: "Minibar" },
      { src: imgTvSuite, etiqueta: "Televisor" },
      { src: imgAireSuite, etiqueta: "Aire acondicionado" },
      { src: imgBanoSuite, etiqueta: "Baño suite" },
    ],
  },
  {
    id: "suite-presidencial",
    nombre: "Suite Presidencial",
    etiqueta: "Premium",
    icono: "fa-crown",
    premium: true,
    resumen: "Nuestra categoría superior, con salón VIP y jacuzzi.",
    detalle:
      "Categoría superior con cama presidencial, salón VIP, jacuzzi, minibar y televisor.",
    comodidades: [
      { icono: "fa-crown", texto: "Salón VIP" },
      { icono: "fa-hot-tub-person", texto: "Jacuzzi" },
      minibar,
      aire,
      tv,
    ],
    galeria: [
      { src: imgCamaPresidencial, etiqueta: "Suite Presidencial" },
      { src: imgSalaPresidencial, etiqueta: "Salón VIP" },
      { src: imgJacuzzi, etiqueta: "Jacuzzi" },
      { src: imgMinibar2, etiqueta: "Minibar" },
      { src: imgBanoSuite, etiqueta: "Baño" },
    ],
  },
  {
    id: "familiar",
    nombre: "Familiar",
    etiqueta: "En familia",
    icono: "fa-people-roof",
    resumen: "Espacio amplio para viajar todos juntos.",
    detalle:
      "Habitación pensada para viajar en familia, con aire acondicionado, televisor y baño.",
    comodidades: [{ icono: "fa-people-roof", texto: "Espacio amplio" }, aire, tv, bano],
    galeria: [
      { src: imgFamiliar, etiqueta: "Familiar" },
      { src: imgTvDoble, etiqueta: "Televisor" },
      { src: imgAireDoble, etiqueta: "Aire acondicionado" },
      { src: imgBanoSencilla, etiqueta: "Baño" },
    ],
  },
  {
    id: "cabana",
    nombre: "Cabaña",
    etiqueta: "Naturaleza",
    icono: "fa-tree",
    resumen: "Descansa rodeado de naturaleza.",
    detalle:
      "Cabaña rodeada de naturaleza con cama, televisor, aire acondicionado y baño.",
    comodidades: [{ icono: "fa-tree", texto: "Vista natural" }, aire, tv, bano],
    galeria: [
      { src: imgCamaCabana, etiqueta: "Cabaña" },
      { src: imgVistaCabana, etiqueta: "Vista natural" },
      { src: imgTvCabana, etiqueta: "Televisor" },
      { src: imgBanoCabana, etiqueta: "Baño" },
    ],
  },
];

// Tipo de habitación abierto en el modal (null = cerrado)
const selectedType = ref(null);
const activeImageIndex = ref(0);

const abrirModal = (tipo) => {
  selectedType.value = tipo;
  activeImageIndex.value = 0;
};

const cerrarModal = () => {
  selectedType.value = null;
  activeImageIndex.value = 0;
};

const verHabitacionesDisponibles = () => {
  cerrarModal();
  router.push("/rooms");
};
</script>

<template>
  <div class="bg-sky-100/90 min-h-[75vh]">
    <!-- Banner principal amplio que llega más abajo -->
    <section
      class="relative min-h-[440px] sm:min-h-[520px] flex items-center bg-slate-900 text-white py-20 px-4 sm:px-6 bg-cover bg-center overflow-hidden"
      :style="{ backgroundImage: `url(${fotoHotel})` }"
    >
      <div
        class="absolute inset-0 bg-gradient-to-b from-slate-950/75 via-slate-900/65 to-slate-950/85"
      ></div>

      <div class="relative z-10 max-w-5xl mx-auto text-center">
        <span
          class="inline-flex items-center gap-2 rounded-full bg-sky-500/25 border border-sky-300/50 px-4 py-1.5 text-sm font-semibold text-sky-100 mb-4 shadow-sm"
        >
          <i class="fa-solid fa-hotel"></i> Tu descanso comienza aquí
        </span>
        <h1 class="text-4xl sm:text-6xl font-extrabold tracking-tight">
          Bienvenido a ADSO Hotel
        </h1>
        <p class="mt-4 text-sm sm:text-lg text-slate-200 max-w-3xl mx-auto leading-relaxed">
          Un lugar pensado para brindarte comodidad, calidez y momentos inolvidables. Descubre nuestros espacios y elige el ambiente ideal para tu estadía.
        </p>
      </div>
    </section>

    <!-- Sección de tipos con fondo azul cielo suave para destacar las tarjetas blancas -->
    <section
      class="bg-gradient-to-b from-sky-100 via-sky-100/85 to-indigo-50/80 border-t border-sky-200/80 py-16 px-4 sm:px-6"
    >
      <div class="max-w-7xl mx-auto">
        <div class="mb-12 text-center">
          <span
            class="inline-flex items-center gap-2 rounded-full bg-white ring-1 ring-sky-300 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-sky-700 shadow-xs"
          >
            <i class="fa-solid fa-hotel"></i> Nuestro hotel
          </span>
          <h2 class="mt-4 text-3xl sm:text-4xl font-extrabold text-slate-900">
            Tipos de habitación que ofrecemos
          </h2>
          <div class="mx-auto mt-3 h-1 w-16 rounded-full bg-sky-500"></div>
          <p class="mt-3 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Cada espacio está preparado para que te sientas como en casa. Haz clic en el que más te guste y conoce lo que incluye.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <article
            v-for="tipo in roomTypes"
            :key="tipo.id"
            @click="abrirModal(tipo)"
            @keydown.enter="abrirModal(tipo)"
            tabindex="0"
            class="group flex cursor-pointer flex-col overflow-hidden rounded-3xl bg-white shadow-md ring-1 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl focus:outline-none focus-visible:ring-4"
            :class="
              tipo.premium
                ? 'ring-amber-300 hover:shadow-amber-500/30'
                : 'ring-sky-200/90 hover:ring-sky-500 hover:shadow-sky-500/30'
            "
          >
            <!-- Foto completa, con fondo difuminado para llenar los lados -->
            <div class="relative h-64 overflow-hidden bg-slate-900">
              <img
                :src="tipo.galeria[0].src"
                alt=""
                aria-hidden="true"
                class="absolute inset-0 h-full w-full scale-125 object-cover opacity-60 blur-xl"
              />
              <img
                :src="tipo.galeria[0].src"
                :alt="tipo.nombre"
                class="relative h-full w-full object-contain transition-transform duration-700 group-hover:scale-105"
              />

              <span
                class="absolute top-3 left-3 flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold shadow-lg"
                :class="
                  tipo.premium
                    ? 'bg-amber-400 text-slate-900'
                    : 'bg-white/95 text-slate-800'
                "
              >
                <i class="fa-solid" :class="tipo.icono"></i>
                {{ tipo.etiqueta }}
              </span>

              <span
                class="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-slate-900/75 px-3 py-1 text-xs text-white"
              >
                <i class="fa-solid fa-camera"></i> {{ tipo.galeria.length }} fotos
              </span>
            </div>

            <div class="flex flex-1 flex-col p-6">
              <h3
                class="text-xl font-bold text-slate-900 transition-colors group-hover:text-sky-600"
              >
                {{ tipo.nombre }}
              </h3>
              <p class="mt-1 text-sm text-slate-500">{{ tipo.resumen }}</p>

              <ul class="mt-4 flex flex-wrap gap-2">
                <li
                  v-for="item in tipo.comodidades"
                  :key="item.texto"
                  class="flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors group-hover:bg-sky-50 group-hover:text-sky-700"
                >
                  <i class="fa-solid" :class="item.icono"></i>
                  {{ item.texto }}
                </li>
              </ul>

              <div class="mt-auto pt-5">
                <span
                  class="flex items-center justify-center gap-2 rounded-xl bg-slate-900 py-2.5 text-sm font-semibold text-white transition-colors group-hover:bg-sky-600"
                >
                  Ver detalles
                  <i
                    class="fa-solid fa-arrow-right transition-transform group-hover:translate-x-1"
                  ></i>
                </span>
              </div>
            </div>
          </article>
        </div>

        <!-- Línea separadora decorativa -->
        <div class="my-14 flex items-center gap-4">
          <div
            class="h-px flex-1 bg-gradient-to-r from-transparent via-sky-300 to-sky-400/70"
          ></div>
          <span
            class="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-sky-600 ring-1 ring-sky-200 shadow-sm"
          >
            <i class="fa-solid fa-gem text-sm"></i>
          </span>
          <div
            class="h-px flex-1 bg-gradient-to-l from-transparent via-sky-300 to-sky-400/70"
          ></div>
        </div>

        <!-- Bloques informativos debajo de las tarjetas -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div
            v-for="bloque in bloquesExperiencia"
            :key="bloque.titulo"
            class="rounded-3xl bg-white/95 p-6 ring-1 ring-sky-200/80 shadow-sm hover:shadow-md hover:ring-sky-300 transition-all"
          >
            <div
              class="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-100 text-sky-700 text-base mb-4"
            >
              <i class="fa-solid" :class="bloque.icono"></i>
            </div>
            <h3 class="text-lg font-bold text-slate-900">
              {{ bloque.titulo }}
            </h3>
            <p class="mt-2 text-sm text-slate-600 leading-relaxed">
              {{ bloque.descripcion }}
            </p>
          </div>
        </div>

        <!-- Línea separadora antes del mensaje de cierre -->
        <div class="my-12 flex items-center gap-4">
          <div
            class="h-px flex-1 bg-gradient-to-r from-transparent via-sky-300 to-sky-400/70"
          ></div>
          <span
            class="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-sky-600 ring-1 ring-sky-200 shadow-sm"
          >
            <i class="fa-solid fa-heart text-sm"></i>
          </span>
          <div
            class="h-px flex-1 bg-gradient-to-l from-transparent via-sky-300 to-sky-400/70"
          ></div>
        </div>

        <!-- Mensaje de cierre con decoración y botón sutil -->
        <div
          class="rounded-3xl bg-white/95 border border-sky-200/90 px-6 py-8 sm:px-10 text-center shadow-sm ring-1 ring-sky-100"
        >
          <div class="flex items-center justify-center gap-3 mb-3">
            <span
              class="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-100 text-sky-700"
            >
              <i class="fa-solid fa-mug-hot text-base"></i>
            </span>
            <span
              class="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-100 text-amber-700"
            >
              <i class="fa-solid fa-star text-base"></i>
            </span>
          </div>

          <h3 class="text-2xl sm:text-3xl font-extrabold text-slate-900">
            ¡Gracias por elegirnos y ser parte de ADSO Hotel!
          </h3>
          <p class="mt-2.5 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Nos encanta recibirte y hacer que cada estadía se sienta especial. Aquí siempre tendrás un espacio tranquilo, limpio y listo para tu próximo descanso.
          </p>

          <div class="mt-6">
            <button
              type="button"
              @click="verHabitacionesDisponibles"
              class="inline-flex items-center gap-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white px-5 py-2.5 text-xs sm:text-sm font-semibold shadow-sm transition-colors cursor-pointer"
            >
              Explorar habitaciones disponibles
              <i class="fa-solid fa-arrow-right"></i>
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Modal flotante integrado -->
    <div
      v-if="selectedType"
      @click.self="cerrarModal"
      class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 p-4"
    >
      <div
        class="relative w-full max-w-xl rounded-3xl bg-white shadow-2xl ring-1 ring-slate-200 overflow-hidden"
      >
        <button
          type="button"
          @click="cerrarModal"
          aria-label="Cerrar modal"
          class="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-slate-900/80 text-white hover:bg-sky-600 transition-colors cursor-pointer"
        >
          <i class="fa-solid fa-xmark text-sm"></i>
        </button>

        <!-- Visor de fotos con fondo difuminado y foto completa -->
        <div class="bg-slate-900">
          <div class="relative h-64 overflow-hidden flex items-center justify-center">
            <img
              :src="selectedType.galeria[activeImageIndex].src"
              alt=""
              aria-hidden="true"
              class="absolute inset-0 h-full w-full scale-125 object-cover opacity-55 blur-xl"
            />
            <img
              :src="selectedType.galeria[activeImageIndex].src"
              :alt="selectedType.galeria[activeImageIndex].etiqueta"
              class="relative h-full w-full object-contain p-2"
            />
            <span
              class="absolute bottom-3 left-3 rounded-full bg-slate-900/80 px-3 py-1 text-xs font-medium text-white"
            >
              {{ selectedType.galeria[activeImageIndex].etiqueta }}
            </span>
          </div>

          <!-- Miniaturas -->
          <div class="flex gap-2 p-2.5 bg-slate-950 overflow-x-auto">
            <button
              type="button"
              v-for="(foto, idx) in selectedType.galeria"
              :key="idx"
              @click="activeImageIndex = idx"
              class="shrink-0 h-12 w-16 rounded-lg overflow-hidden border-2 transition-all cursor-pointer"
              :class="
                activeImageIndex === idx
                  ? 'border-sky-400 scale-105'
                  : 'border-transparent opacity-60 hover:opacity-100'
              "
            >
              <img
                :src="foto.src"
                :alt="foto.etiqueta"
                class="h-full w-full object-cover"
              />
            </button>
          </div>
        </div>

        <!-- Información y botón Ver habitaciones disponibles -->
        <div class="p-6">
          <span
            class="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-700"
          >
            <i class="fa-solid" :class="selectedType.icono"></i>
            {{ selectedType.etiqueta }}
          </span>
          <h3 class="mt-2 text-2xl font-bold text-slate-900">
            {{ selectedType.nombre }}
          </h3>
          <p class="mt-2 text-sm text-slate-600 leading-relaxed">
            {{ selectedType.detalle }}
          </p>

          <ul class="mt-4 flex flex-wrap gap-2">
            <li
              v-for="item in selectedType.comodidades"
              :key="item.texto"
              class="flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-medium text-slate-700"
            >
              <i class="fa-solid text-sky-600" :class="item.icono"></i>
              {{ item.texto }}
            </li>
          </ul>

          <div
            class="mt-6 pt-4 border-t border-slate-100 flex items-center justify-end gap-2.5"
          >
            <button
              type="button"
              @click="cerrarModal"
              class="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
            >
              Cerrar
            </button>
            <button
              type="button"
              @click="verHabitacionesDisponibles"
              class="rounded-xl bg-sky-600 hover:bg-sky-700 px-4 py-2 text-xs font-semibold text-white transition-colors cursor-pointer"
            >
              Ver habitaciones disponibles <i class="fa-solid fa-arrow-right ml-1"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>