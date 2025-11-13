<script setup>
import { RouterLink } from "vue-router";
// Import fungsi dari Vue
// defineProps → untuk terima data dari komponen induk (JobListings.vue)
// ref → untuk cipta data reaktif
// computed → untuk cipta nilai auto-kira berdasarkan keadaan tertentu
import { defineProps, ref, computed } from "vue";

// Terima 1 prop iaitu 'job' (berupa objek kerja tunggal)
const props = defineProps({
  job: Object,
});

// Cipta pembolehubah reaktif untuk kawal sama ada tunjuk semua teks atau ringkasan
const showFullDescription = ref(false);

// Fungsi untuk toggle (tukar nilai) sama ada mahu paparkan penuh atau ringkas
const toggleFullDescription = () => {
  showFullDescription.value = !showFullDescription.value;
};

// Gunakan computed untuk hasilkan teks description yang dipendekkan
const truncatedDescription = computed(() => {
  // Ambil description asal dari job
  let description = props.job.description;

  // Jika tidak mahu tunjuk penuh, potong kepada 90 aksara pertama dan tambah "..."
  if (!showFullDescription.value) {
    description = description.substring(0, 90) + "...";
  }

  // Pulangkan hasil akhir (sama ada pendek atau penuh)
  return description;
});
</script>

<template>
  <!-- Kad kerja individu -->
  <div class="bg-white rounded-xl shadow-md relative">
    <div class="p-4">
      <div class="mb-6">
        <div class="text-gray-600 my-2">{{ job.type }}</div>
        <h3 class="text-xl font-bold">{{ job.title }}</h3>
      </div>

      <!-- Bahagian deskripsi kerja -->
      <div class="mb-5">
        <!-- Teks deskripsi (pendek atau penuh) -->
        <div>{{ truncatedDescription }}</div>

        <!-- Butang untuk tukar antara "More" atau "Less" -->
        <button
          @click="toggleFullDescription"
          class="text-green-500 hover:text-green-600 mb-5"
        >
          {{ showFullDescription ? "Less" : "More" }}
        </button>
      </div>

      <h3 class="text-green-500 mb-2">{{ job.salary }} / Year</h3>

      <div class="border border-gray-100 mb-5"></div>

      <!-- Paparan lokasi dan butang "Read More" -->
      <div class="flex flex-col lg:flex-row justify-between mb-4">
        <div class="text-orange-700 mb-3">
          <i class="pi pi-map-marker text-orange-700"></i>
          {{ job.location }}
        </div>

        <!-- Butang untuk ke halaman penuh kerja -->
        <RouterLink
          :to="'/jobs/' + job.id"
          class="h-[36px] bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-center text-sm"
        >
          Read More
        </RouterLink>
      </div>
    </div>
  </div>
</template>
