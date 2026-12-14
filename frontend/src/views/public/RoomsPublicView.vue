<script setup>
import { ref, computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import { fetchRooms } from "../../services/roomServices";

import imgSencilla from "../../assets/images/rooms/cama-sencilla.jpg";
import imgDoble from "../../assets/images/rooms/cama-doble-.jpg";
import imgSuite from "../../assets/images/rooms/cama-suite.jpg";
import imgPresidencial from "../../assets/images/rooms/cama-suite-presidencial.jpg";
import imgFamiliar from "../../assets/images/rooms/habitacio-familiar.jpg";
import imgCabana from "../../assets/images/rooms/cama-cabaña.jpg";

const router = useRouter();
const backendUrl = import.meta.env.VITE_BACKEND_URL || "http://127.0.0.1:8000";

const rooms = ref([]);
const isLoading = ref(true);
const errorMsg = ref("");
const filtro = ref("todas");
const searchQuery = ref("");
const brokenImages = ref({});

const categoriasBase = [
  "estándar",
  "doble",
  "suite",
  "suite presidencial",
  "familiar",
  "cabaña",
];

// Normaliza tildes/espacios para que "Estandar" y "estándar" coincidan bien
const normalizarTexto = (texto) =>
  String(texto || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

// Solo las habitaciones que el administrador tiene como "disponible"
const disponibles = computed(() =>
  rooms.value.filter(
    (r) => String(r.status || "").trim().toLowerCase() === "disponible"
  )
);

// Siempre incluye "todas" y las 6 categorías (más cualquier otro tipo extra que exista)
const tipos = computed(() => {
  const extras = disponibles.value
    .map((r) => String(r.type || "").trim().toLowerCase())
    .filter(Boolean);
  return ["todas", ...new Set([...categoriasBase, ...extras])];
});

const visibles = computed(() => {
  const consulta = normalizarTexto(searchQuery.value);

  return disponibles.value.filter((r) => {
    const tipoRoom = normalizarTexto(r.type);
    const filtroNorm = normalizarTexto(filtro.value);

    const coincideTipo =
      filtroNorm === "todas" || tipoRoom === filtroNorm;

    const coincideBusqueda =
      !consulta ||
      normalizarTexto(r.room_number).includes(consulta) ||
      tipoRoom.includes(consulta) ||
      normalizarTexto(r.description).includes(consulta);

    return coincideTipo && coincideBusqueda;
  });
});

const imagenPorTipo = (room) => {
  const tipo = normalizarTexto(room?.type);
  if (tipo.includes("presidencial")) return imgPresidencial;
  if (tipo.includes("suite")) return imgSuite;
  if (tipo.includes("familiar")) return imgFamiliar;
  if (tipo.includes("caba")) return imgCabana;
  if (tipo.includes("doble")) return imgDoble;
  return imgSencilla;
};

// Foto subida por el administrador; si no hay o falla al cargar, usa la del tipo
const portada = (room) => {
  if (brokenImages.value[room.id]) {
    return imagenPorTipo(room);
  }
  const ruta = Array.isArray(room.images) ? room.images[0] : null;
  if (ruta) {
    if (String(ruta).startsWith("http")) return ruta;
    return `${backendUrl}${String(ruta).startsWith("/") ? ruta : `/${ruta}`}`;
  }
  return imagenPorTipo(room);
};

const handleImgError = (roomId) => {
  brokenImages.value[roomId] = true;
};

const formatCurrency = (value) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(Number(value || 0));

// Busca en el router la ruta del detalle (:room_id, :roomId o :id)
const verDetalle = (room) => {
  const ruta = router
    .getRoutes()
    .find((r) => /:(room_id|roomId|id)\b/.test(r.path));

  if (!ruta) {
    errorMsg.value = "Falta la ruta del detalle en el router.";
    return;
  }

  const destino = ruta.path.replace(/:(room_id|roomId|id)[^/]*/, String(room.id));
  router.push(destino);
};

const limpiarFiltros = () => {
  filtro.value = "todas";
  searchQuery.value = "";
};

const irAlInicio = () => {
  router.push("/");
};

onMounted(async () => {
  try {
    const lista = await fetchRooms();
    rooms.value = Array.isArray(lista) ? lista : [];
  } catch (err) {
    console.error("Error al cargar habitaciones:", err);
    errorMsg.value = "No se pudieron cargar las habitaciones.";
  } finally {
    isLoading.value = false;
  }
});
</script>

<template>
  <div
    class="bg-gradient-to-b from-sky-100 via-sky-100/85 to-indigo-50/80 min-h-[75vh]"
  >
    <section class="max-w-7xl mx-auto py-12 px-4 sm:px-6">
      <!-- Encabezado superior con pill, título y mensajito -->
      <div class="text-center max-w-3xl mx-auto mb-8">
        <span
          class="inline-flex items-center gap-2 rounded-full bg-white ring-1 ring-sky-300 px-4 py-1.5 text-xs sm:text-sm font-bold text-sky-700 shadow-xs"
        >
          <i class="fa-solid fa-door-open"></i> Catálogo en tiempo real
        </span>

        <h1 class="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
          Explora nuestras habitaciones disponibles
        </h1>

        <p class="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
          Busca por número, tipo o comodidad y haz clic en la que prefieras para ver todos sus detalles y reservar.
        </p>
      </div>

      <p v-if="isLoading" class="py-16 text-center text-slate-600 font-medium">
        <i class="fa-solid fa-circle-notch fa-spin mr-2 text-sky-600 text-lg"></i>
        Cargando habitaciones...
      </p>

      <div
        v-else-if="errorMsg"
        class="rounded-3xl border border-rose-200 bg-rose-50 p-8 text-center text-sm font-semibold text-rose-700 shadow-sm"
      >
        {{ errorMsg }}
      </div>

      <div
        v-else-if="disponibles.length === 0"
        class="rounded-3xl bg-white p-14 text-center text-slate-600 ring-1 ring-sky-200 shadow-sm"
      >
        <i class="fa-solid fa-bed mb-3 block text-3xl text-sky-600"></i>
        <p class="text-base font-semibold text-slate-800">
          Por ahora no hay habitaciones disponibles.
        </p>
        <p class="text-sm text-slate-500 mt-1">
          Vuelve a consultar en unos minutos o explora la página principal.
        </p>
        <button
          type="button"
          @click="irAlInicio"
          class="mt-5 inline-flex items-center gap-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
        >
          <i class="fa-solid fa-arrow-left"></i> Volver al inicio
        </button>
      </div>

      <template v-else>
        <!-- Buscador larguito arriba y los filtros de los 6 tipos abajo -->
        <div class="mb-10 space-y-5">
          <div class="max-w-3xl mx-auto">
            <div class="relative">
              <i
                class="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm"
              ></i>
              <input
                v-model="searchQuery"
                type="text"
                placeholder="Buscar habitación por número, tipo (suite, cabaña...) o descripción..."
                class="w-full rounded-2xl bg-white border border-sky-200/90 pl-11 pr-10 py-3 text-sm text-slate-800 shadow-sm placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-4 focus:ring-sky-200/80 transition-all"
              />
              <button
                v-if="searchQuery"
                type="button"
                @click="searchQuery = ''"
                aria-label="Limpiar búsqueda"
                class="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <i class="fa-solid fa-xmark"></i>
              </button>
            </div>
          </div>

          <div class="flex flex-wrap justify-center gap-2.5">
            <button
              type="button"
              v-for="t in tipos"
              :key="t"
              @click="filtro = t"
              class="cursor-pointer rounded-full px-4 py-2 text-xs sm:text-sm font-bold capitalize ring-1 transition-all"
              :class="
                filtro === t
                  ? 'bg-sky-600 text-white ring-sky-600 shadow-sm'
                  : 'bg-white text-slate-700 ring-sky-200 hover:ring-sky-400 hover:text-sky-700'
              "
            >
              {{ t }}
            </button>
          </div>
        </div>

        <!-- Si el filtro o búsqueda no arroja resultados -->
        <div
          v-if="visibles.length === 0"
          class="rounded-3xl bg-white p-12 text-center text-slate-600 ring-1 ring-sky-200 shadow-sm"
        >
          <i class="fa-solid fa-magnifying-glass mb-3 block text-2xl text-sky-600"></i>
          <p class="text-base font-bold text-slate-800">
            No encontramos habitaciones con ese filtro o búsqueda
          </p>
          <p class="text-sm text-slate-500 mt-1">
            Prueba con otra categoría o limpia el buscador para ver todas las disponibles.
          </p>
          <button
            type="button"
            @click="limpiarFiltros"
            class="mt-4 inline-flex items-center gap-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
          >
            Ver todas las disponibles
          </button>
        </div>

        <!-- Grid de habitaciones -->
        <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <article
            v-for="room in visibles"
            :key="room.id"
            @click="verDetalle(room)"
            @keydown.enter="verDetalle(room)"
            tabindex="0"
            class="group flex cursor-pointer flex-col overflow-hidden rounded-3xl bg-white shadow-md ring-1 ring-sky-200/90 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-sky-500/30 hover:ring-sky-500 focus:outline-none focus-visible:ring-4"
          >
            <div class="relative h-60 overflow-hidden bg-slate-900">
              <img
                :src="portada(room)"
                alt=""
                aria-hidden="true"
                class="absolute inset-0 h-full w-full scale-125 object-cover opacity-60 blur-xl"
              />
              <img
                :src="portada(room)"
                :alt="`Habitación ${room.room_number}`"
                @error="handleImgError(room.id)"
                class="relative h-full w-full object-contain transition-transform duration-700 group-hover:scale-105"
              />

              <span
                class="absolute top-3 left-3 rounded-full bg-emerald-100 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-700 shadow-xs"
              >
                Disponible
              </span>

              <span
                v-if="room.capacity"
                class="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-slate-900/80 px-3 py-1 text-xs font-medium text-white"
              >
                <i class="fa-solid fa-user-group text-[11px]"></i>
                {{ room.capacity }}
                {{ Number(room.capacity) === 1 ? "persona" : "personas" }}
              </span>
            </div>

            <div class="flex flex-1 flex-col p-6">
              <span class="text-xs font-bold uppercase tracking-wider text-sky-600">
                {{ room.type }}
              </span>
              <h3
                class="mt-1 text-xl font-bold text-slate-900 transition-colors group-hover:text-sky-600"
              >
                Habitación #{{ room.room_number }}
              </h3>
              <p class="mt-1.5 line-clamp-2 text-sm text-slate-500 leading-relaxed">
                {{ room.description || "Espacio cómodo y preparado para tu descanso." }}
              </p>

              <ul
                v-if="Array.isArray(room.amenities) && room.amenities.length > 0"
                class="mt-4 flex flex-wrap gap-1.5"
              >
                <li
                  v-for="(am, i) in room.amenities.slice(0, 3)"
                  :key="i"
                  class="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 group-hover:bg-sky-50 group-hover:text-sky-700 transition-colors"
                >
                  {{ am }}
                </li>
              </ul>

              <div
                class="mt-auto flex items-center justify-between gap-3 pt-5 border-t border-slate-100"
              >
                <p>
                  <span class="text-lg font-extrabold text-slate-900">
                    {{ formatCurrency(room.price_per_night) }}
                  </span>
                  <span class="text-xs text-slate-500"> / noche</span>
                </p>
                <span
                  class="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors group-hover:bg-sky-600"
                >
                  Ver detalle
                  <i
                    class="fa-solid fa-arrow-right transition-transform group-hover:translate-x-1"
                  ></i>
                </span>
              </div>
            </div>
          </article>
        </div>
      </template>

      <!-- Separador y cierre cálido antes del footer -->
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

      <div
        class="rounded-3xl bg-white/95 border border-sky-200/90 px-6 py-7 text-center shadow-sm ring-1 ring-sky-100"
      >
        <p class="text-base sm:text-lg font-bold text-slate-900">
          ¿Quieres conocer primero los tipos de habitación del hotel?
        </p>
        <p class="mt-1 text-sm text-slate-600">
          Vuelve al inicio para comparar categorías y ver qué incluye cada una.
        </p>
        <button
          type="button"
          @click="irAlInicio"
          class="mt-4 inline-flex items-center gap-2 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200 px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
        >
          <i class="fa-solid fa-house"></i> Ir a la página principal
        </button>
      </div>
    </section>
  </div>
</template>