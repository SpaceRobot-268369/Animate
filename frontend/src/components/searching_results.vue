<template>
  <h1>Only for test</h1>
  <div class="searching-results">
    <p><strong>Search Keyword:</strong> {{ props.sharedData.search || 'None' }}</p>

    <p><strong>Selected Genres:</strong> 
      <span v-if="props.sharedData.selectedGenres.length">
        {{ props.sharedData.selectedGenres }}
      </span>
      <span v-else>
        None
      </span>
    </p>

    <p><strong>Selected Year:</strong> {{ props.sharedData.selectedYear || 'None' }}</p>
    
    <p><strong>Selected Season:</strong> {{ props.sharedData.selectedSeason || 'None' }}</p>

    <p><strong>Selected Format:</strong> {{ props.sharedData.selectedFormat || 'None' }}</p>

    <!-- Search Button -->
    <button @click="searchAnime">Search</button>
  </div>

  <h1>Search Results</h1>
  <div v-if="loading">Loading...</div>
  <div v-else-if="error">{{ error }}</div>
  <div v-else-if="results.length">
    <ul>
      <li v-for="anime in results" :key="anime.id">
        <img :src="anime.coverImage.large" alt="cover" width="100" />
        <div>
          <strong>{{ anime.title.romaji }}</strong> ({{ anime.season }} {{ anime.seasonYear }})
          <p>Genres: {{ anime.genres.join(', ') }}</p>
          <p>Format: {{ anime.format }}</p>
          <p>Status: {{ anime.status }}</p>
        </div>
      </li>
    </ul>
  </div>
  <div v-else>No results found.</div>
</template>

<script setup>
import { ref } from 'vue';
import axios from 'axios';

const props = defineProps(['sharedData']);

const results = ref([]);
const loading = ref(false);
const error = ref('');

async function searchAnime() {
  loading.value = true;
  error.value = '';
  results.value = [];

  try {
    const response = await axios.post('http://localhost:3000/api/search', {
      keyword: props.sharedData.search,
      genres: props.sharedData.selectedGenres,
      year: props.sharedData.selectedYear,
      season: props.sharedData.selectedSeason,
      format: props.sharedData.selectedFormat
    });

    results.value = response.data;
  } catch (err) {
    console.error(err);
    error.value = 'Failed to fetch search results.';
  } finally {
    loading.value = false;
  }
}
</script>