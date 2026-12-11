<script setup>
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { fetchRoomById } from "../../services/roomServices";

// fotos de apoyo por si la habitacion no tiene imagen guardada en la base de datos
import imgSencilla from "../../assets/images/rooms/cama-individual.jpeg";
import imgDoble from "../../assets/images/rooms/doble-cama.jpg";
import imgCamaDoble from "../../assets/images/rooms/cama-doble.jpeg";
import imgSuite from "../../assets/images/rooms/suite.jpg";
import imgBalcon from "../../assets/images/rooms/balcon.jpeg";
import imgJacuzzi from "../../assets/images/rooms/jacuzzi.jpeg";
import imgMinibar from "../../assets/images/rooms/minibar.png";
import imgTelevisor from "../../assets/images/rooms/televisor.jpg";
import imgAire from "../../assets/images/rooms/aire-acondicionado.webp";

const route = useRoute();
const router = useRouter();
const backendUrl = import.meta.env.VITE_BACKEND_URL || "http://127.0.0.1:8000";

const room = ref(null);
const activeImage = ref("");
const galleryImages = ref([]);
const isLoading = ref(false);
const errorMsg = ref("");

// agrega una foto a la lista solo si aun no esta incluida
const pushUnique = (lista, foto) => {
  if (foto && !lista.includes(foto)) {
    lista.push(foto);
  }
};

// arma las fotos de la habitacion segun lo que realmente trae en tipo, descripcion y amenidades
const buildRoomImages = (data) => {
  const num = String(data?.room_number || "").trim();
  const tipo = String(data?.type || "").toLowerCase();
  const desc = String(data?.description || "").toLowerCase();
  const amenidades = Array.isArray(data?.amenities)
    ? data.amenities.join(" ").toLowerCase()
    : String(data?.amenities || "").toLowerCase();

  // la habitacion 102 se mantiene como esta
  if (num === "102") {
    return [imgSencilla];
  }

  const lista = [];

  // foto principal segun numero o tipo
  if (num === "105") pushUnique(lista, imgBalcon);
  else if (num === "106") pushUnique(lista, imgDoble);
  else if (num === "107") pushUnique(lista, imgJacuzzi);
  else if (tipo.includes("suite")) pushUnique(lista, imgSuite);
  else if (tipo.includes("doble")) pushUnique(lista, imgCamaDoble);
  else pushUnique(lista, imgSencilla);

  // agrega las fotos de lo que venga incluido en la habitacion (sin poner cosas que no tiene)
  if (desc.includes("doble cama")) {
    pushUnique(lista, imgDoble);
  }
  if (desc.includes("cama doble") || tipo.includes("doble")) {
    pushUnique(lista, imgCamaDoble);
  }
  if (amenidades.includes("televisor") || amenidades.includes("tv") || desc.includes("televisor") || desc.includes("tv")) {
    pushUnique(lista, imgTelevisor);
  }
  if (amenidades.includes("jacuzzi") || desc.includes("jacuzzi")) {
    pushUnique(lista, imgJacuzzi);
  }
  if (amenidades.includes("minibar") || desc.includes("minibar")) {
    pushUnique(lista, imgMinibar);
  }
  if (
    amenidades.includes("aire acondicionado") ||
    amenidades.includes("aire") ||
    desc.includes("aire acondicionado") ||
    desc.includes("aire")
  ) {
    pushUnique(lista, imgAire);
  }
  if (amenidades.includes("balcón") || amenidades.includes("balcon") || desc.includes("balcón") || desc.includes("balcon")) {
    pushUnique(lista, imgBalcon);
  }

  return lista;
};

// formatea el precio en pesos colombianos sin decimales
const formatCurrency = (value) => {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(Number(value || 0));
};

// carga los datos de la habitacion segun el id de la url
const loadRoom = async () => {
  isLoading.value = true;
  errorMsg.value = "";
  try {
    const roomId = route.params.room_id;
    const data = await fetchRoomById(roomId);
    room.value = data;

    if (data?.images && data.images.length > 0) {
      const urls = data.images.map((img) =>
        img.startsWith("http") ? img : `${backendUrl}${img}`
      );
      galleryImages.value = urls;
      activeImage.value = urls[0];
    } else {
      const fotos = buildRoomImages(data);
      galleryImages.value = fotos;
      activeImage.value = fotos[0];
    }
  } catch (err) {
    console.error("Error al cargar el detalle de la habitacion:", err);
    errorMsg.value = "No se pudo cargar la información de esta habitación.";
  } finally {
    isLoading.value = false;
  }
};

onMounted(() => {
  loadRoom();
});
</script>

<template>
  <div class="bg-slate-50 min-h-[65vh] py-8 px-4 sm:px-6">
    <div class="max-w-5xl mx-auto">
      <!-- boton para regresar al inicio -->
      <button
        type="button"
        @click="router.push({ name: 'home' })"
        class="mb-6 inline-flex items-center gap-2 rounded-xl bg-white border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
      >
        <i class="fa-solid fa-arrow-left"></i>
        <span>Volver al inicio</span>
      </button>

      <!-- estado de carga -->
      <div v-if="isLoading" class="flex flex-col items-center justify-center py-20 text-slate-500">
        <i class="fa-solid fa-circle-notch fa-spin text-3xl text-sky-600 mb-3"></i>
        <p class="text-sm font-medium">Cargando información de la habitación...</p>
      </div>

      <!-- mensaje de error -->
      <div
        v-else-if="errorMsg"
        class="rounded-2xl bg-rose-50 border border-rose-200 p-6 text-center text-sm text-rose-700"
      >
        {{ errorMsg }}
      </div>

      <!-- tarjeta con la informacion completa -->
      <div
        v-else-if="room"
        class="rounded-2xl bg-white border border-slate-100 shadow-sm overflow-hidden"
      >
        <div class="grid grid-cols-1 lg:grid-cols-2">
          <!-- foto principal y miniaturas de lo que incluye -->
          <div class="p-4 sm:p-6 bg-slate-50 border-b lg:border-b-0 lg:border-r border-slate-100">
            <div class="h-72 sm:h-80 w-full rounded-xl overflow-hidden bg-slate-200">
              <img
                :src="activeImage"
                :alt="`Habitación ${room.room_number}`"
                class="h-full w-full object-cover"
              />
            </div>

            <!-- miniaturas de las fotos que corresponden a la habitacion -->
            <div v-if="galleryImages.length > 1" class="mt-3 flex gap-2 overflow-x-auto pb-1">
              <button
                v-for="(img, idx) in galleryImages"
                :key="idx"
                type="button"
                @click="activeImage = img"
                class="h-16 w-20 rounded-lg overflow-hidden border-2 shrink-0 transition-all cursor-pointer"
                :class="
                  activeImage === img
                    ? 'border-sky-600'
                    : 'border-transparent opacity-75 hover:opacity-100'
                "
              >
                <img :src="img" class="h-full w-full object-cover" />
              </button>
            </div>
          </div>

          <!-- informacion detallada de la habitacion -->
          <div class="p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-bold uppercase tracking-wide text-sky-600">
                  {{ room.type }}
                </span>
                <span
                  class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize"
                  :class="
                    room.status === 'disponible'
                      ? 'bg-emerald-100 text-emerald-700 border-emerald-200'
                      : 'bg-amber-100 text-amber-700 border-amber-200'
                  "
                >
                  {{ room.status }}
                </span>
              </div>

              <h1 class="mt-2 text-2xl sm:text-3xl font-bold text-slate-800">
                Habitación #{{ room.room_number }}
              </h1>

              <p class="mt-2 text-sm text-slate-600">
                <i class="fa-solid fa-user-group text-slate-400 mr-1.5"></i>
                Capacidad:
                <strong class="text-slate-800">
                  {{ room.capacity }} {{ room.capacity === 1 ? "persona" : "personas" }}
                </strong>
              </p>

              <div class="mt-5">
                <h2 class="text-xs font-bold uppercase tracking-wide text-slate-700 mb-1.5">
                  Descripción
                </h2>
                <p class="text-sm text-slate-600 leading-relaxed">
                  {{ room.description || "Sin descripción registrada." }}
                </p>
              </div>

              <div class="mt-5">
                <h2 class="text-xs font-bold uppercase tracking-wide text-slate-700 mb-2">
                  Amenidades
                </h2>
                <div v-if="room.amenities && room.amenities.length > 0" class="flex flex-wrap gap-2">
                  <span
                    v-for="(item, idx) in room.amenities"
                    :key="idx"
                    class="inline-flex items-center gap-1.5 rounded-full bg-sky-50 border border-sky-200 px-3 py-1 text-xs font-medium text-sky-700"
                  >
                    <i class="fa-solid fa-check text-[10px]"></i>
                    <span>{{ item }}</span>
                  </span>
                </div>
                <p v-else class="text-xs text-slate-400">
                  Sin amenidades registradas.
                </p>
              </div>
            </div>

            <div class="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between">
              <div>
                <span class="text-xs text-slate-500 block">Precio por noche</span>
                <span class="text-2xl font-bold text-slate-800">
                  {{ formatCurrency(room.price_per_night) }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>