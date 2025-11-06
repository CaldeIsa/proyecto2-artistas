
<script setup>
import { ref, onMounted } from "vue";
import { listMuseums, enqueue } from "../api";
const museums = ref([]);
const form = ref({ name:"", year:"", location:"" });
async function load(){ museums.value = await listMuseums(); }
onMounted(load);
async function add(){ 
  if(!form.value.name) return alert("Nombre requerido");
  await enqueue({ entity:"museum", action:"add", payload:{ name:form.value.name, year:Number(form.value.year), location:form.value.location } });
  alert("Encolado. Ejecuta apply-updates.");
  form.value = { name:"", year:"", location:"" };
}
async function remove(id){ await enqueue({ entity:"museum", action:"delete", payload:{ _id:id } }); alert("Eliminación encolada. Ejecuta apply-updates."); }
</script>
<template>
  <div>
    <h2>Museos</h2>
    <div style="display:flex;gap:8px;margin-bottom:12px;flex-wrap:wrap">
      <input v-model="form.name" placeholder="Nombre" />
      <input v-model="form.year" placeholder="Año" />
      <input v-model="form.location" placeholder="Ubicación" />
      <button @click="add">Agregar</button>
    </div>
    <ul>
      <li v-for="m in museums" :key="m._id">
        <b>{{ m.name }}</b> — {{ m.year }} — {{ m.location }}
        <button @click="remove(m._id)">Eliminar</button>
      </li>
    </ul>
    <button @click="load">Refrescar</button>
  </div>
</template>
