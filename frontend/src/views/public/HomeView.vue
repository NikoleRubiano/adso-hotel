<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { fetchRooms } from "../../services/roomServices";

// fotos de apoyo por si la habitacion no tiene imagen guardada en la base de datos
import imgSencilla from "../../assets/images/rooms/cama-individual.jpeg";
import imgDoble from "../../assets/images/rooms/doble-cama.jpg";
import imgCamaDoble from "../../assets/images/rooms/cama-doble.jpeg";
import imgSuite from "../../assets/images/rooms/suite.jpg";
import imgBalcon from "../../assets/images/rooms/balcon.jpeg";
import imgJacuzzi from "../../assets/images/rooms/jacuzzi.jpeg";
import imgMinibar from "../../assets/images/rooms/minibar.png";

const router = useRouter();
const backendUrl = import.meta.env.VITE_BACKEND_URL || "http://127.0.0.1:8000";

const rooms = ref([]);
const isLoading = ref(false);
const errorMsg = ref("");

// elige una foto de respaldo segun las amenidades, el numero o el tipo de habitacion
const getFallbackImage = (room) => {
  const num = String(room?.room_number || "").trim();
  const tipo = String(room?.type || "").toLowerCase();
  const amenidades = Array.isArray(room?.amenities)
    ? room.amenities.join(" ").toLowerCase()
    : String(room?.amenities || "").toLowerCase();

  // revisa primero amenidades para variar las fotos
  if (amenidades.includes("jacuzzi")) return imgJacuzzi;
  if (amenidades.includes("balcón") || amenidades.includes("balcon")) return imgBalcon;
  if (amenidades.includes("minibar")) return imgMinibar;

  // asigna fotos distintas en las habitaciones 105 a 107 para no repetir la misma imagen
  if (num === "105") return imgCamaDoble;
  if (num === "106") return imgDoble;
  if (num === "107") return imgJacuzzi;

  if (tipo.includes("suite")) return imgSuite;
  if (tipo.includes("doble")) return imgDoble;
  if (tipo.includes("sencilla") || tipo.includes("estandar") || tipo.includes("estándar")) {
    return imgSencilla;
  }
  return imgCamaDoble;
};

// usa la imagen de la api si existe; si no, toma una de respaldo
const getRoomImage = (room) => {
  if (room?.images && room.images.length > 0) {
    const ruta = room.images[0];
    if (ruta.startsWith("http")) return ruta;
    return `${backendUrl}${ruta}`;
  }
  return getFallbackImage(room);
};

// formatea el precio en pesos colombianos sin decimales
const formatCurrency = (value) => {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(Number(value || 0));
};

// consulta las habitaciones al cargar la vista
const loadRooms = async () => {
  isLoading.value = true;
  errorMsg.value = "";
  try {
    const data = await fetchRooms();
    rooms.value = Array.isArray(data) ? data : [];
  } catch (err) {
    console.error("Error al cargar habitaciones:", err);
    errorMsg.value = "No se pudieron cargar las habitaciones.";
  } finally {
    isLoading.value = false;
  }
};

// navega a la vista de detalle con el id de la habitacion
const irAlDetalle = (roomId) => {
  router.push({ name: "room-detail", params: { room_id: roomId } });
};

onMounted(() => {
  loadRooms();
});
</script>

<template>
  <div class="bg-slate-50 min-h-[65vh]">
    <!-- banner principal -->
    <section class="bg-slate-900 text-white py-12 px-4">
      <div class="max-w-6xl mx-auto text-center">
        <h1 class="text-3xl sm:text-4xl font-bold tracking-tight">
          Bienvenido a ADSO Hotel
        </h1>
        <p class="mt-2 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
          Conoce nuestras habitaciones disponibles y haz clic en cualquiera para ver más información.
        </p>
      </div>
    </section>

    <!-- listado de habitaciones -->
    <section class="max-w-6xl mx-auto py-10 px-4 sm:px-6">
      <div class="mb-6">
        <h2 class="text-2xl font-bold text-slate-800">Habitaciones</h2>
        <p class="text-sm text-slate-500 mt-1">
          Haz clic en una habitación para ver su detalle completo
        </p>
      </div>

      <!-- estado de carga -->
      <div v-if="isLoading" class="flex flex-col items-center justify-center py-16 text-slate-500">
        <i class="fa-solid fa-circle-notch fa-spin text-3xl text-sky-600 mb-3"></i>
        <p class="text-sm font-medium">Cargando habitaciones...</p>
      </div>

      <!-- mensaje de error -->
      <div
        v-else-if="errorMsg"
        class="rounded-2xl bg-rose-50 border border-rose-200 p-6 text-center text-sm text-rose-700"
      >
        {{ errorMsg }}
      </div>

      <!-- sin habitaciones -->
      <div
        v-else-if="rooms.length === 0"
        class="rounded-2xl bg-white border border-slate-100 p-12 text-center shadow-sm"
      >
        <div class="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400 text-2xl">
          <i class="fa-solid fa-door-closed"></i>
        </div>
        <h3 class="text-base font-semibold text-slate-700">No hay habitaciones para mostrar</h3>
      </div>

      <!-- tarjetas de habitaciones -->
      <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <article
          v-for="room in rooms"
          :key="room.id"
          @click="irAlDetalle(room.id)"
          class="group cursor-pointer rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md hover:border-sky-200 overflow-hidden transition-all flex flex-col"
        >
          <div class="relative h-48 w-full bg-slate-100 overflow-hidden">
            <img
              :src="getRoomImage(room)"
              :alt="`Habitación ${room.room_number}`"
              class="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <span
              class="absolute top-3 right-3 inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize"
              :class="
                room.status === 'disponible'
                  ? 'bg-emerald-100 text-emerald-700 border-emerald-200'
                  : 'bg-amber-100 text-amber-700 border-amber-200'
              "
            >
              {{ room.status }}
            </span>
          </div>

          <div class="p-5 flex-1 flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-bold uppercase tracking-wide text-sky-600">
                  {{ room.type }}
                </span>
                <span class="text-xs text-slate-500">
                  <i class="fa-solid fa-user-group text-slate-400 mr-1"></i>
                  {{ room.capacity }} {{ room.capacity === 1 ? "persona" : "personas" }}
                </span>
              </div>

              <h3 class="mt-1.5 text-lg font-bold text-slate-800 group-hover:text-sky-600 transition-colors">
                Habitación #{{ room.room_number }}
              </h3>
            </div>

            <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
              <div>
                <span class="text-base font-bold text-slate-800">
                  {{ formatCurrency(room.price_per_night) }}
                </span>
                <span class="text-xs text-slate-500"> / noche</span>
              </div>
              <span class="text-xs font-semibold text-sky-600">
                Ver detalle <i class="fa-solid fa-arrow-right ml-1"></i>
              </span>
            </div>
          </div>
        </article>
      </div>
    </section>
  </div>
</template>