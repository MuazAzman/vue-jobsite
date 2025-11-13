// Import CSS utama dan ikon
import "./assets/main.css";
import "primeicons/primeicons.css";

import Toast from "vue-toastification";

import "vue-toastification/dist/index.css";

// Import router yang kita buat di index.js
import router from "./router/index.js";

// Import fungsi untuk buat aplikasi Vue
import { createApp } from "vue";
import App from "./App.vue";

// Cipta aplikasi utama berdasarkan App.vue
const app = createApp(App);

// Gunakan router dalam aplikasi (sambungkan sistem peta jalan)
app.use(router);
app.use(Toast);

// Pasang (mount) aplikasi ke dalam elemen <div id="app"> dalam index.html
app.mount("#app");
