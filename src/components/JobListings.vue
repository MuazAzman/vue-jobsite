<script setup>
import { RouterLink } from "vue-router";

// Import komponen JobListing untuk paparkan setiap kerja secara individu
import JobListing from "./JobListing.vue";

// Import fungsi ref dan defineProps dari Vue
// ref → untuk cipta data reaktif
// defineProps → untuk terima data dari komponen induk (App.vue)
import { ref, reactive, defineProps, onMounted } from "vue";

import axios from "axios";

import PulseLoader from "vue-spinner/src/PulseLoader.vue";

const jobs = ref([]);

const state = reactive({
  jobs: [],
  isLoading: true,
});

onMounted(async () => {
  try {
    const response = await axios.get("/api/jobs");
    state.jobs = response.data;
  } catch (error) {
    console.error("Error fetching jobs", error);
  } finally {
    state.isLoading = false;
  }
});

// Semak data dalam console (tujuan debugging)
console.log(jobs.value);

// Terima props dari komponen induk (App.vue)
defineProps({
  // limit menentukan berapa banyak kerja mahu dipaparkan
  limit: Number,

  // showButton menentukan sama ada butang "View All Jobs" perlu dipaparkan atau tidak
  showButton: {
    type: Boolean,
    default: false, // nilai lalai jika tidak diberi
  },
});
</script>

<template>
  <!-- Seksyen utama untuk senarai kerja -->
  <section class="bg-blue-50 px-4 py-10">
    <div class="container-xl lg:container m-auto">
      <h2 class="text-3xl font-bold text-green-500 mb-6 text-center">
        Browse Jobs
      </h2>
      <!-- Show spinner while loading is true -->
      <div v-if="state.isLoading" class="text-center text-gray-500 py-6">
        <PulseLoader />
      </div>

      <!-- Grid untuk susunan kad kerja -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <!-- Slice() digunakan supaya hanya paparkan 'limit' kerja pertama -->
        <!-- :key="job.id" ialah key unik untuk setiap kerja -->
        <!-- :job="job" untuk hantar data kerja ke komponen joblisting -->
        <JobListing
          v-for="job in state.jobs.slice(0, limit || state.jobs.length)"
          :key="job.id"
          :job="job"
        />
      </div>
    </div>
  </section>

  <!-- Seksyen untuk butang "View All Jobs" -->
  <!-- Ditunjukkan hanya jika showButton = true -->
  <section v-if="showButton" class="m-auto max-w-lg my-10 px-6">
    <RouterLink
      to="/jobs"
      class="block bg-black text-white text-center py-4 px-6 rounded-xl hover:bg-gray-700"
    >
      View All Jobs
    </RouterLink>
  </section>
</template>
