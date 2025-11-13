// Import fungsi untuk cipta router dan sejarah navigasi (tanpa reload)
import { createRouter, createWebHistory } from "vue-router";

// Import halaman yang akan dipaparkan untuk laluan "/"
import HomeView from "@/views/HomeView.vue";
import JobsView from "@/views/JobsView.vue";
import NotFoundView from "@/views/NotFoundView.vue";
import JobView from "@/views/JobView.vue";
import AddJobView from "@/views/AddJobView.vue";
import EditJobView from "@/views/EditJobView.vue";

// Cipta router dan tentukan laluan (routes)
const router = createRouter({
  // Gunakan mod sejarah (seperti laman web biasa, tanpa hash #)
  history: createWebHistory(import.meta.env.BASE_URL),

  // Senarai laluan
  routes: [
    {
      // Bila pengguna buka URL "/"
      path: "/",

      // Nama bagi laluan ini (optional)
      name: "home",

      // Komponen yang akan dipaparkan di RouterView
      component: HomeView,
    },
    {
      // Bila pengguna buka URL "/"
      path: "/jobs",

      // Nama bagi laluan ini (optional)
      name: "jobs",

      // Komponen yang akan dipaparkan di RouterView
      component: JobsView,
    },
    {
      // Bila pengguna buka URL "/"
      path: "/jobs/:id",

      // Nama bagi laluan ini (optional)
      name: "job",

      // Komponen yang akan dipaparkan di RouterView
      component: JobView,
    },
    {
      path: "/jobs/add",
      name: "add-job",
      component: AddJobView,
    },
    {
      path: "/jobs/edit/:id",
      name: "edit-job",
      component: EditJobView,
    },
    {
      // Bila pengguna buka URL "/"
      path: "/:catchAll(.*)",

      // Nama bagi laluan ini (optional)
      name: "notfoundview",

      // Komponen yang akan dipaparkan di RouterView
      component: NotFoundView,
    },
  ],
});

// Eksport supaya boleh digunakan dalam main.js
export default router;
