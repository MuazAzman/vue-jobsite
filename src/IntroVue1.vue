<script>
export default {
  // `data()` ialah function yang mengembalikan semua data reactive untuk component ini
  data() {
    return {
      // `name1` adalah satu variable string
      name1: "John Doe",
      // `status` adalah variable yang boleh berubah-ubah, kita akan guna untuk condition display
      status: "active",
      // `tasks` adalah array yang menyimpan senarai tugas
      tasks: ["Task 1", "Task 2", "Task 3"],
      // `link` adalah URL yang akan digunakan dalam anchor tag
      link: "https://translate.google.com/?sl=en&tl=ms&text=&op=translate",
    };
  },
  // `methods` mengandungi function/function yang boleh dipanggil dari template
  methods: {
    toggleStatus() {
      // function ini tukar status secara bergilir: active -> pending -> inactive -> active
      if (this.status === "active") {
        this.status = "pending";
      } else if (this.status === "pending") {
        this.status = "inactive";
      } else {
        this.status = "active";
      }
    },
  },
};
</script>

<template>
  <!-- Paparkan nilai `name1` -->
  <h1>{{ name1 }}</h1>

  <!-- Conditional rendering ikut status -->
  <p v-if="status === 'active'">User is active</p>
  <p v-else-if="status === 'pending'">User is pending</p>
  <p v-else>User is inactive</p>

  <h3>Task:</h3>
  <ul>
    <!-- Loop melalui array `tasks` untuk buat list item -->
    <!-- :key penting untuk performance dan tracking oleh Vue -->
    <li v-for="task in tasks" :key="task">{{ task }}</li>
  </ul>

  <!-- Anchor tag dengan dynamic href -->
  <!-- v-bind:href sama dengan :href -->
  <a :href="link">Click for Google</a>
  <br />

  <!-- Button yang panggil method toggleStatus bila diklik -->
  <button v-on:click="toggleStatus">Change Status</button>
</template>
