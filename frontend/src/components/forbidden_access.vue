<template>
  <div class="forbidden-container">
    <h1 class="error-code">403</h1>
    <p class="error-title">Access Denied</p>
    <p class="error-message">You do not have permission to view this page.</p>
    <a href="/" class="home-link">← Back to Home</a>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';

onMounted(async () => {
    document.title = 'AniMate - Access Denied'
})


</script>

<style src="./forbidden_access.css"></style>