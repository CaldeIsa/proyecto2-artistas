
<script setup>
import { ref } from "vue";
import { login, me } from "../api";
const username = ref("");
const password = ref("");
const user = ref(null);
async function doLogin() {
  try {
    const data = await login(username.value, password.value);
    user.value = data.user;
  } catch (e) {
    alert(e.message);
  }
}
async function check(){ user.value = (await me())?.user || null; }
check();
</script>
<template>
  <div style="max-width:420px">
    <h2>Login</h2>
    <label>Usuario</label>
    <input v-model="username" />
    <label>Clave</label>
    <input v-model="password" type="password" />
    <button @click="doLogin">Ingresar</button>
    <div v-if="user"><p>Sesión activa como: <b>{{ user.username }}</b></p></div>
  </div>
</template>
<style scoped>
label{display:block;margin-top:8px}
input{width:100%;padding:8px;margin-top:4px}
button{margin-top:12px;padding:8px 12px}
</style>
