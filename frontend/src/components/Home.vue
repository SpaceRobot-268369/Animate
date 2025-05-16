<template>
  <div class="home-container">
    <header class="home-header">
      <h1>Welcome to AniMate!</h1>

      <p v-if="isGuest">You are browsing as a guest.</p>
      <p v-else>Hello, {{ username }} 👋</p>
    </header>

    <main class="home-main">
      <section class="cards">
        <div class="card" v-for="n in 3" :key="n">
          <h3>Feature {{ n }}</h3>
          <p>This is a sample feature section.</p>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'


const isGuest = ref(false)       // if guest
const username = ref('NekoUser') // for testing
</script>

<style scoped>
@import './Home.css';
</style>