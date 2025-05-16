<template>
  <div class="home-container">
    <header class="home-header">
      <h1>Welcome to AniMate!</h1>

      <p v-if="isGuest">You are browsing as a guest.</p>
      <p v-else>Hello, {{ username }} 👋</p>
    </header>

    <main class="home-main">
      <section class="cards">
        <h2>Daily Recommendation</h2>
        <div class="card">
          <img src="http://www.example.com" alt="example image 1" />
          <img src="http://www.example.com" alt="example image 2" />
          <img src="http://www.example.com" alt="example image 2" />
        </div>

        <h2>Animation</h2>
        <h3>Weekly</h3>
        <div class="card">
          <img src="http://www.example.com" alt="example image 1" />
          <img src="http://www.example.com" alt="example image 2" />
          <img src="http://www.example.com" alt="example image 2" />
        </div>

        <h3>The best of the year</h3>
        <div class="card">
          <img src="http://www.example.com" alt="example image 1" />
          <img src="http://www.example.com" alt="example image 2" />
          <img src="http://www.example.com" alt="example image 2" />
        </div>

        <h2>Anime Roles</h2>
        <div class="card">
          <img src="http://www.example.com" alt="example image 1" />
          <img src="http://www.example.com" alt="example image 2" />
          <img src="http://www.example.com" alt="example image 2" />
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