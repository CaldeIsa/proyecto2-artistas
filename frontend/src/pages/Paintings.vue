
<script setup>
import { ref, onMounted } from "vue";
import { listPaintings, enqueue, listMuseums, listPainters } from "../api";
const paintings = ref([]);
const museums = ref([]);
const painters = ref([]);
const form = ref({ title:"", technique:"", year:"", description:"", museumId:"", painterId:"" });
async function load(){ paintings.value = await listPaintings(); museums.value = await listMuseums(); painters.value = await listPainters(); }
onMounted(load);
async function add(){ 
  if(!form.value.title) return alert("Título requerido");
  await enqueue({ entity:"painting", action:"add", payload:{ title:form.value.title, technique:form.value.technique, year:Number(form.value.year), description:form.value.description, museumId:form.value.museumId, painterId:form.value.painterId } });
  alert("Encolado. Ejecuta apply-updates.");
  form.value = { title:"", technique:"", year:"", description:"", museumId:"", painterId:"" };
}
async function remove(id){ await enqueue({ entity:"painting", action:"delete", payload:{ _id:id } }); alert("Eliminación encolada. Ejecuta apply-updates."); }
</script>
<template>
  <div>
    <h2>Pinturas</h2>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px;margin-bottom:12px">
      <input v-model="form.title" placeholder="Título" />
      <input v-model="form.technique" placeholder="Técnica" />
      <input v-model="form.year" placeholder="Año" />
      <input v-model="form.description" placeholder="Descripción" />
      <select v-model="form.museumId">
        <option value="">-- Museo --</option>
        <option v-for="m in museums" :key="m._id" :value="m._id">{{ m.name }}</option>
      </select>
      <select v-model="form.painterId">
        <option value="">-- Pintor --</option>
        <option v-for="p in painters" :key="p._id" :value="p._id">{{ p.name }}</option>
      </select>
      <button @click="add">Agregar</button>
    </div>
    <ul>
      <li v-for="p in paintings" :key="p._id" style="margin-bottom:8px">
        <b>{{ p.title }}</b> — {{ p.technique }} — {{ p.year }}<br/>
        <small>{{ p.description }}</small><br/>
        <i>Museo:</i> {{ p.museum?.name || p.museumId }} — <i>Pintor:</i> {{ p.painter?.name || p.painterId }}
        <div><button @click="remove(p._id)">Eliminar</button></div>
      </li>
    </ul>
    <button @click="load">Refrescar</button>
  </div>
</template>
