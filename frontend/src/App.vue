
<template>
  <div>
    <nav style="display:flex; gap:12px; padding:12px; border-bottom:1px solid #ddd">
      <router-link to="/">Inicio</router-link>
      <router-link to="/paintings">Pinturas</router-link>
      <router-link to="/museums">Museos</router-link>
      <router-link to="/painters">Pintores</router-link>
      <router-link to="/login">Login</router-link>
    </nav>
    <main style="padding:16px">
      <router-view />
    </main>
  </div>
</template>
