
import { createApp } from "vue";
import { createRouter, createWebHistory } from "vue-router";
import App from "./App.vue";
import Home from "./pages/Home.vue";
import Login from "./pages/Login.vue";
import Paintings from "./pages/Paintings.vue";
import Museums from "./pages/Museums.vue";
import Painters from "./pages/Painters.vue";

const routes = [
  { path: "/", component: Home },
  { path: "/login", component: Login },
  { path: "/paintings", component: Paintings },
  { path: "/museums", component: Museums },
  { path: "/painters", component: Painters }
];
const router = createRouter({ history: createWebHistory(), routes });
createApp(App).use(router).mount("#app");
