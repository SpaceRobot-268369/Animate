<template>
  <div class="results-container">
    <h2>Search Results</h2>
    <div v-if="loading">Loading...</div>
    <div v-else-if="results.length === 0">No results found.</div>
    <div v-else class="results-grid">
      <div v-for="anime in results" :key="anime.id" class="anime-card">
        <img :src="anime.coverImage.large" :alt="anime.title.romaji" />
        <h3>{{ anime.title.english || anime.title.romaji }}</h3>
        <p>{{ anime.format }} | {{ anime.season }} {{ anime.seasonYear }}</p>
        <p>{{ anime.genres.join(', ') }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
// const baseURL = import.meta.env.VITE_API_BASE_URL;

const results = ref([])
const loading = ref(true)
const route = useRoute()

onMounted(async () => {
  const searchParams = route.query

  const res = await fetch('/api/search', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      keyword: searchParams.keyword || '',
      genres: searchParams.genres ? [searchParams.genres] : [],
      year: searchParams.year || '',
      season: searchParams.season || '',
      format: searchParams.format || ''
    })
  })

  const data = await res.json()
  results.value = data
  loading.value = false
})
</script>

<style scoped>
.results-container {
  padding: 20px;
}
.results-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 16px;
}
.anime-card {
  background: #1e1e1e;
  border-radius: 12px;
  padding: 10px;
  color: #fff;
  text-align: center;
}
.anime-card img {
  width: 100%;
  border-radius: 8px;
}
.anime-card{

  font-family: "Shippori Antique", sans-serif;
  font-weight: 400;
  font-style: normal;




}
</style>