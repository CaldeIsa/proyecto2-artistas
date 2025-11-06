
<script setup>
import { ref, onMounted } from "vue";
import { me } from "../api";
import { useRouter } from "vue-router";
const user = ref(null);
const router = useRouter();
onMounted(async () => { user.value = (await me())?.user || null; });
function go(path){ router.push(path); }
</script>
<template>
  <section>
    <h1>Menú principal</h1>
    <p v-if="user">Bienvenido, <b>{{ user.username }}</b>.</p>
    <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(220px,1fr)); gap:12px; margin-top:16px">
      <button @click="go('/paintings')" style="padding:12px">🎨 Pinturas</button>
      <button @click="go('/museums')" style="padding:12px">🏛️ Museos</button>
      <button @click="go('/painters')" style="padding:12px">🧑‍🎨 Pintores</button>
    </div>
  </section>
</template>
