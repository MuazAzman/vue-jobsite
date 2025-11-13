<script setup>
// ===============================
// Import dari Vue
// ===============================
import { defineProps } from "vue";

// ===============================
// defineProps digunakan untuk menerima 'props'
// Props ialah data yang dihantar dari parent component (contohnya App.vue)
// Dalam kes ini, Hero.vue boleh terima 'title' dan 'subtitle'
// ===============================
defineProps({
  title: {
    type: String, // Jenis data: String
    default: "Become a Vue Dev", // Nilai default jika parent tidak bagi props
  },
  subtitle: {
    type: String, // Jenis data: String
    default: "Find the Vue job that fits your skills and needs", // Nilai default jika parent tidak bagi props
  },
});
</script>

<template>
  <!-- ===============================
       Section hero dengan background hijau
       Padding top & bottom 20 (py-20)
       Margin bottom 4 (mb-4)
       =============================== -->
  <section class="bg-green-700 py-20 mb-4">
    <div
      class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center"
    >
      <!-- ===============================
           Text di tengah (text-center)
           Subtitle dalam h1, title akan dipaparkan
           =============================== -->
      <div class="text-center">
        <h1 class="text-4xl font-extrabold text-white sm:text-5xl md:text-6xl">
          {{ title }}
          <!-- Paparkan subtitle dari props -->
        </h1>
        <p class="my-4 text-xl text-white">
          Find the Vue job that fits your skills and needs
        </p>
      </div>
    </div>
  </section>
</template>
