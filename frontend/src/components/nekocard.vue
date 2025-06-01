<template>
  <div class="neko-card">
    <img v-if="imageUrl" :src="imageUrl" alt="Random Neko" />
    <p v-else>Loading neko...</p>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const imageUrl = ref('')

onMounted(async () => {
  try {
    const res = await fetch('https://nekos.best/api/v2/neko')
    const data = await res.json()
    if (data.results && data.results[0]) {
      imageUrl.value = data.results[0].url
    }
  } catch (err) {
    console.error('Failed to fetch neko:', err)
  }
})
</script>

<style scoped>
@import './NekoCard.css';


</style>