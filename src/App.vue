<script setup>
import Navbar from "@/components/Navbar.vue";
// sebagai skrin untuk display ui tanpa reloed
import { RouterView } from "vue-router";
</script>

<template>
  <Navbar />
  <RouterView />
</template>
