<script setup>
import { ref, computed, onMounted, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { fetchRooms } from "../../services/roomServices";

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

const route = useRoute();
const router = useRouter();
const backendUrl = import.meta.env.VITE_BACKEND_URL || "http://127.0.0.1:8000";

const room = ref(null);
const isLoading = ref(false);
const errorMsg = ref("");
const activeImageIndex = ref(0);

const resolveBackendImage = (ruta) => {
  if (!ruta) return null;
  if (String(ruta).startsWith("http")) return ruta;
  const limpia = String(ruta).startsWith("/") ? ruta : `/${ruta}`;
  return `${backendUrl}${limpia}`;
};

const buildFallbackGallery = (currentRoom) => {
  const tipo = String(currentRoom?.type || "").toLowerCase();

  if (tipo.includes("presidencial")) {
    return [
      { src: imgCamaPresidencial, etiqueta: "Suite Presidencial" },
      { src: imgSalaPresidencial, etiqueta: "Salón VIP" },
      { src: imgJacuzzi, etiqueta: "Jacuzzi" },
      { src: imgMinibar2, etiqueta: "Minibar" },
    ];
  }
  if (tipo.includes("suite")) {
    return [
      { src: imgCamaSuite, etiqueta: "Suite" },
      { src: imgSalaSuite, etiqueta: "Sala" },
      { src: imgMinibar, etiqueta: "Minibar" },
      { src: imgTvSuite, etiqueta: "Televisor" },
      { src: imgAireSuite, etiqueta: "Aire acondicionado" },
      { src: imgBanoSuite, etiqueta: "Baño suite" },
    ];
  }
  if (tipo.includes("familiar")) {
    return [
      { src: imgFamiliar, etiqueta: "Familiar" },
      { src: imgTvDoble, etiqueta: "Televisor" },
      { src: imgAireDoble, etiqueta: "Aire acondicionado" },
      { src: imgBanoSencilla, etiqueta: "Baño" },
    ];
  }
  if (tipo.includes("cabaña") || tipo.includes("cabana")) {
    return [
      { src: imgCamaCabana, etiqueta: "Cabaña" },
      { src: imgVistaCabana, etiqueta: "Vista natural" },
      { src: imgTvCabana, etiqueta: "Televisor" },
      { src: imgBanoCabana, etiqueta: "Baño" },
    ];
  }
  if (tipo.includes("doble")) {
    return [
      { src: imgCamaDoble, etiqueta: "Habitación doble" },
      { src: imgTvDoble, etiqueta: "Televisor" },
      { src: imgAireDoble, etiqueta: "Aire acondicionado" },
      { src: imgBanoSencilla, etiqueta: "Baño" },
    ];
  }
  return [
    { src: imgCamaSencilla, etiqueta: "Habitación estándar" },
    { src: imgTvSencilla, etiqueta: "Televisor" },
    { src: imgAireSencilla, etiqueta: "Aire acondicionado" },
    { src: imgBanoSencilla, etiqueta: "Baño" },
  ];
};

const gallery = computed(() => {
  if (!room.value) return [];
  if (Array.isArray(room.value.images) && room.value.images.length > 0) {
    return room.value.images
      .map((ruta, idx) => ({
        src: resolveBackendImage(ruta),
        etiqueta: `Foto ${idx + 1}`,
      }))
      .filter((item) => Boolean(item.src));
  }
  return buildFallbackGallery(room.value);
});

const amenitiesList = computed(() => {
  if (!room.value?.amenities) return [];
  if (Array.isArray(room.value.amenities)) {
    return room.value.amenities.map((a) => String(a).trim()).filter(Boolean);
  }
  return String(room.value.amenities)
    .split(",")
    .map((a) => a.trim())
    .filter(Boolean);
});

const cambiarFoto = (paso) => {
  const total = gallery.value.length;
  activeImageIndex.value = (activeImageIndex.value + paso + total) % total;
};

// Icono según el nombre de la comodidad
const iconoComodidad = (nombre) => {
  const n = nombre.toLowerCase();
  if (n.includes("aire")) return "fa-snowflake";
  if (n.includes("tv") || n.includes("televis")) return "fa-tv";
  if (n.includes("wifi") || n.includes("wi-fi")) return "fa-wifi";
  if (n.includes("jacuzzi")) return "fa-hot-tub-person";
  if (n.includes("bar")) return "fa-martini-glass";
  if (n.includes("baño")) return "fa-bath";
  if (n.includes("cama")) return "fa-bed";
  return "fa-check";
};

const formatCurrency = (value) => {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(Number(value || 0));
};

const loadRoomDetail = async () => {
  const targetId = route.params.room_id || route.params.roomId || route.params.id;
  if (!targetId) {
    errorMsg.value = "No se encontró el identificador de la habitación.";
    return;
  }

  isLoading.value = true;
  errorMsg.value = "";
  activeImageIndex.value = 0;

  try {
    const roomsList = await fetchRooms();
    const list = Array.isArray(roomsList) ? roomsList : [];
    const found = list.find((item) => String(item.id) === String(targetId));

    if (!found) {
      errorMsg.value = "No se encontró esta habitación.";
      room.value = null;
    } else {
      room.value = found;
    }
  } catch (err) {
    console.error("Error al cargar habitación:", err);
    errorMsg.value = "No se pudo cargar la información de la habitación.";
  } finally {
    isLoading.value = false;
  }
};

const volver = () => {
  if (window.history.length > 1) {
    router.back();
  } else {
    router.push("/rooms");
  }
};

onMounted(() => {
  loadRoomDetail();
});

watch(
  () => [route.params.room_id, route.params.roomId, route.params.id],
  () => {
    loadRoomDetail();
  }
);
</script>

<template>
  <div
    class="bg-gradient-to-b from-sky-100 via-sky-100/85 to-indigo-50/80 min-h-[75vh] py-10 px-4 sm:px-6"
  >
    <div class="max-w-6xl mx-auto">
      <button
        type="button"
        @click="volver"
        class="mb-6 inline-flex items-center rounded-xl bg-white border border-sky-200 px-4 py-2 text-xs sm:text-sm font-semibold text-slate-700 shadow-xs hover:border-sky-500 hover:text-sky-600 transition-all cursor-pointer"
      >
        <i class="fa-solid fa-arrow-left mr-2 text-sky-600"></i>
        Volver a habitaciones
      </button>

      <div
        v-if="isLoading"
        class="rounded-3xl bg-white border border-sky-200/80 p-14 text-center text-slate-500 shadow-sm"
      >
        <i class="fa-solid fa-circle-notch fa-spin text-3xl text-sky-600 mb-3"></i>
        <p class="text-sm font-medium">Cargando habitación...</p>
      </div>

      <div
        v-else-if="errorMsg"
        class="rounded-3xl bg-rose-50 border border-rose-200 p-8 text-center text-sm text-rose-700"
      >
        <p class="font-semibold mb-3">{{ errorMsg }}</p>
        <button
          type="button"
          @click="router.push('/rooms')"
          class="rounded-xl bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 cursor-pointer"
        >
          Ver habitaciones disponibles
        </button>
      </div>

      <div
        v-else-if="room"
        class="rounded-3xl bg-white shadow-xl shadow-sky-500/10 ring-1 ring-sky-200/90 overflow-hidden"
      >
        <div class="grid grid-cols-1 lg:grid-cols-12">
          <!-- Galería -->
          <div class="lg:col-span-7 min-w-0 bg-slate-900 flex flex-col">
            <div class="relative h-72 sm:h-96 w-full overflow-hidden">
              <!-- Fondo difuminado + foto completa -->
              <img
                v-if="gallery[activeImageIndex]"
                :src="gallery[activeImageIndex].src"
                alt=""
                aria-hidden="true"
                class="absolute inset-0 h-full w-full scale-125 object-cover opacity-50 blur-2xl"
              />
              <img
                v-if="gallery[activeImageIndex]"
                :src="gallery[activeImageIndex].src"
                :alt="gallery[activeImageIndex].etiqueta"
                class="relative h-full w-full object-contain"
              />
              <template v-if="gallery.length > 1">
                <button
                  type="button"
                  @click="cambiarFoto(-1)"
                  aria-label="Foto anterior"
                  class="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-slate-800 shadow-lg hover:bg-sky-600 hover:text-white transition-colors"
                >
                  <i class="fa-solid fa-chevron-left"></i>
                </button>
                <button
                  type="button"
                  @click="cambiarFoto(1)"
                  aria-label="Foto siguiente"
                  class="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-slate-800 shadow-lg hover:bg-sky-600 hover:text-white transition-colors"
                >
                  <i class="fa-solid fa-chevron-right"></i>
                </button>
              </template>
              <span
                class="absolute top-3.5 left-3.5 inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold capitalize"
                :class="
                  room.status === 'disponible'
                    ? 'bg-emerald-100 text-emerald-700 border-emerald-200'
                    : 'bg-amber-100 text-amber-700 border-amber-200'
                "
              >
                {{ room.status || "disponible" }}
              </span>
              <span
                v-if="gallery[activeImageIndex]"
                class="absolute bottom-3 left-3.5 rounded-lg bg-slate-900/80 px-3 py-1 text-xs font-medium text-white"
              >
                {{ gallery[activeImageIndex].etiqueta }}
              </span>
            </div>

            <div
              v-if="gallery.length > 1"
              class="flex gap-2.5 p-3 bg-slate-950 overflow-x-auto"
            >
              <button
                type="button"
                v-for="(foto, idx) in gallery"
                :key="idx"
                @click="activeImageIndex = idx"
                class="relative shrink-0 h-14 w-20 rounded-lg overflow-hidden border-2 transition-all cursor-pointer"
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

          <!-- Datos principales -->
          <div class="lg:col-span-5 p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-bold uppercase tracking-wider text-sky-600">
                  {{ room.type }}
                </span>
                <span
                  v-if="room.capacity"
                  class="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700"
                >
                  <i class="fa-solid fa-user-group text-sky-600"></i>
                  {{ room.capacity }}
                  {{ Number(room.capacity) === 1 ? "persona" : "personas" }}
                </span>
              </div>

              <h1 class="mt-2 text-3xl font-extrabold text-slate-900">
                Habitación #{{ room.room_number }}
              </h1>

              <div class="mt-5 rounded-2xl bg-sky-50 border border-sky-100 px-4 py-3">
                <span class="text-2xl font-extrabold text-slate-900">
                  {{ formatCurrency(room.price_per_night) }}
                </span>
                <span class="text-xs text-slate-500 ml-1">/ noche</span>
              </div>

              <p class="mt-4 text-sm text-slate-600 leading-relaxed">
                {{
                  room.description ||
                  "Habitación acondicionada para brindarte una estadía cómoda en ADSO Hotel."
                }}
              </p>

              <div v-if="amenitiesList.length > 0" class="mt-5">
                <h2 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                  Comodidades
                </h2>
                <div class="flex flex-wrap gap-2">
                  <span
                    v-for="(am, i) in amenitiesList"
                    :key="i"
                    class="inline-flex items-center rounded-xl bg-sky-50/80 border border-sky-200/80 px-3 py-1.5 text-xs font-medium text-slate-700"
                  >
                    <i class="fa-solid text-sky-600 mr-1.5" :class="iconoComodidad(am)"></i>
                    {{ am }}
                  </span>
                </div>
              </div>

              <!-- Botón Reservar ahora solo de vista por ahora -->
              <div class="mt-6">
                <button
                  type="button"
                  @click.prevent
                  class="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white px-5 py-3.5 text-sm font-bold shadow-sm transition-colors cursor-pointer"
                >
                  <i class="fa-solid fa-calendar-check"></i>
                  Reservar ahora
                </button>
              </div>
            </div>

            <div
              class="mt-7 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400"
            >
              <span>ADSO Hotel</span>
              <span>#{{ room.id }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>