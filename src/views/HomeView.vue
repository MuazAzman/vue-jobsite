<script setup>
import Hero from "@/components/Hero.vue";
import HomeCards from "@/components/HomeCards.vue";
import JobListings from "@/components/JobListings.vue";
</script>

<template>
  <Hero />

  <HomeCards />

  <!-- Panggil komponen JobListings -->
  <!-- Hantar dua props kepadanya:
       1️⃣ limit = 3 → hanya paparkan 3 kerja sahaja
       2️⃣ showButton = true → tunjuk butang "View All Jobs"
  -->
  <JobListings :limit="3" :showButton="true" />
</template>
