<template>
  <div class="not-found">
    <h1>404</h1>
    <p>Oops! The page you're looking for doesn't exist.</p>
    <a href="/" class="home-link">Back to Home</a>
  </div>
</template>

<script setup>
// No logic needed, static fallback
import { onMounted } from 'vue';

onMounted( async () =>{
  document.title = "AniMate - Page Not found"
}
)


</script>

<style scoped>
.not-found {
  text-align: center;
  padding: 100px 20px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background-color: #fdfdfd;
  color: #444;
}

.not-found h1 {
  font-size: 100px;
  margin: 0;
  color: #ff6b6b;
}

.not-found p {
  font-size: 1.5rem;
  margin-top: 10px;
}

.home-link {
  display: inline-block;
  margin-top: 30px;
  padding: 12px 24px;
  background-color: #4f46e5;
  color: white;
  text-decoration: none;
  border-radius: 8px;
  transition: background-color 0.3s ease;
}

.home-link:hover {
  background-color: #4338ca;
}
</style>