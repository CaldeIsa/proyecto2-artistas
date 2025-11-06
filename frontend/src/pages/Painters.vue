
<script setup>
import { ref, onMounted } from "vue";
import { listPainters, enqueue } from "../api";
const painters = ref([]);
const form = ref({ name:"", birthYear:"", nationality:"" });
async function load(){ painters.value = await listPainters(); }
onMounted(load);
async function add(){ 
  if(!form.value.name) return alert("Nombre requerido");
  await enqueue({ entity:"painter", action:"add", payload:{ name:form.value.name, birthYear:Number(form.value.birthYear), nationality:form.value.nationality } });
  alert("Encolado. Ejecuta apply-updates.");
  form.value = { name:"", birthYear:"", nationality:"" };
}
async function remove(id){ await enqueue({ entity:"painter", action:"delete", payload:{ _id:id } }); alert("Eliminación encolada. Ejecuta apply-updates."); }
</script>
<template>
  <div>
    <h2>Pintores</h2>
    <div style="display:flex;gap:8px;margin-bottom:12px;flex-wrap:wrap">
      <input v-model="form.name" placeholder="Nombre" />
      <input v-model="form.birthYear" placeholder="Año de nacimiento" />
      <input v-model="form.nationality" placeholder="Nacionalidad" />
      <button @click="add">Agregar</button>
    </div>
    <ul>
      <li v-for="p in painters" :key="p._id">
        <b>{{ p.name }}</b> — Nac: {{ p.birthYear }} — {{ p.nationality }}
        <button @click="remove(p._id)">Eliminar</button>
      </li>
    </ul>
    <button @click="load">Refrescar</button>
  </div>
</template>
