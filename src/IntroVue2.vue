<script setup>
// ===============================
// Bahagian logik (JavaScript logic)
// ===============================

// Import fungsi `ref` daripada Vue untuk cipta data reaktif (data yang boleh berubah dan UI akan auto-kemas kini)
import { ref, onMounted } from "vue";

// Cipta pembolehubah reaktif `name` dan beri nilai awal "John Doe"
const name = ref("John Doe");

// Cipta pembolehubah reaktif `status` dengan nilai awal "active"
const status = ref("active");

// Cipta array reaktif `tasks` yang menyimpan senarai tugasan
const tasks = ref(["Task 1", "Task 2", "Task 3"]);

// Cipta pembolehubah reaktif `newTask` untuk simpan input pengguna semasa menaip tugas baru
const newTask = ref("");

// -------------------------------
// Fungsi untuk tukar status pengguna
// -------------------------------
const toggleStatus = () => {
  // Jika status sekarang ialah "active", tukar kepada "pending"
  if (status.value === "active") {
    status.value = "pending";
  }
  // Jika status sekarang ialah "pending", tukar kepada "inactive"
  else if (status.value === "pending") {
    status.value = "inactive";
  }
  // Jika bukan dua-dua di atas (maksudnya "inactive"), tukar balik ke "active"
  else {
    status.value = "active";
  }
};

// -------------------------------
// Fungsi untuk tambah task baru
// -------------------------------
const addTask = () => {
  // Semak jika input tidak kosong (guna trim untuk buang ruang kosong di depan/belakang)
  if (newTask.value.trim() !== "") {
    // Tambah task baru ke dalam senarai tasks
    tasks.value.push(newTask.value);
    // Kosongkan semula input selepas tambah
    newTask.value = "";
  }
};

// -------------------------------
// Fungsi untuk padam task (DELETE)
// -------------------------------
const deleteTask = (index) => {
  // Fungsi ini menerima parameter "index" iaitu kedudukan item dalam array "tasks"
  // Contoh: jika user tekan "x" pada Task 2 → index = 1

  // `splice()` digunakan untuk buang item dari array berdasarkan index
  // Parameter pertama = posisi mula buang
  // Parameter kedua = berapa banyak item nak buang (1 = hanya item itu sahaja)
  tasks.value.splice(index, 1);

  // Selepas item dibuang, Vue akan automatik kemas kini paparan senarai di skrin
  // Sebab "tasks" ialah pembolehubah reaktif (ref)
};

// -------------------------------
// Lifecycle Hook: onMounted
// -------------------------------

// `onMounted` ialah salah satu **lifecycle hook** Vue
// Maksudnya: kod dalam onMounted() akan dijalankan **setelah komponen siap dipaparkan pada skrin**
// Ini sesuai untuk fetch data dari API, setup event listener, atau jalankan kod yang perlukan DOM sedia.
onMounted(async () => {
  // cuba fetch data daripada API
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos");
    const data = await response.json();

    // set tasks kepada data yang diterima dari API
    // Vue akan automatik update UI kerana 'tasks' ialah ref
    tasks.value = data.map((task) => task.title);
  } catch (error) {
    console.log("Error fetching tasks");
  }
});
</script>

<template>
  <!-- ===============================
       Bahagian paparan (HTML + Vue)
       =============================== -->

  <!-- Paparkan nama pengguna -->
  <h1>{{ name }}</h1>

  <!-- Guna v-if untuk tunjuk mesej berdasarkan nilai 'status' -->
  <p v-if="status === 'active'">User is active</p>
  <p v-else-if="status === 'pending'">User is pending</p>
  <p v-else>User is inactive</p>

  <!-- Borang untuk tambah task baru -->
  <!-- @submit.prevent bermaksud jangan reload page bila submit -->
  <form @submit.prevent="addTask">
    <label for="newTask">Add Task: </label>

    <!-- v-model sambungkan input terus dengan variable 'newTask' -->
    <input type="text" id="newTask" name="newTask" v-model="newTask" />

    <!-- Butang untuk submit borang -->
    <button type="submit">Submit</button>
  </form>

  <!-- Tajuk untuk senarai tugas -->
  <h3>Task:</h3>

  <!-- Ulang setiap item dalam array 'tasks' -->
  <!-- :key penting supaya Vue kenal setiap item unik dan render lebih stabil -->
  <ul>
    <!-- v-for akan ulang setiap task dan juga ambil index -->
    <li v-for="(task, index) in tasks" :key="task">
      <!-- Papar nama task -->
      <span>{{ task }}</span>

      <!-- Butang "x" untuk padam task -->
      <!-- Bila klik, panggil fungsi deleteTask() dan hantar index item itu -->
      <!-- Contoh: klik Task 2 → deleteTask(1) -->
      <button @click="deleteTask(index)">x</button>
    </li>
  </ul>

  <br />

  <!-- Butang untuk tukar status -->
  <!-- v-on:click (atau @click) akan panggil fungsi toggleStatus -->
  <button v-on:click="toggleStatus">Change Status</button>
</template>
