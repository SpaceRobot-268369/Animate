<template>
  <div class="searching_filters">
    <div class="filter-bar">
      <!-- Search -->
      <div class="filter-col">
        <label class="filter-label">Search</label>
        <div class="filter-input search-input">
          <span class="icon">
            <svg width="15" height="15" viewBox="0 0 22 22">
              <path fill="#bab1a4" d="M14.45 13.05l3.77 3.77a1 1 0 1 1-1.42 1.42l-3.77-3.77A6.96 6.96 0 0 1 8 15a7 7 0 1 1 7-7c0 1.66-.57 3.19-1.55 4.38zM8 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10z"/>
            </svg>
          </span>
          <input type="text" v-model="sharedData.search" placeholder="Search anime..." />
          <span class="clear-icon" v-if="sharedData.search" @click="sharedData.search = ''">✕</span>
        </div>
      </div>

      <!-- Genres Dropdown -->
      <div class="filter-col">
        <label class="filter-label">Genres</label>
        <div class="filter-input" @click="toggleDropdown('genre')">
          <span class="filter-value">
            <template v-if="sharedData.selectedGenres.length">
              {{ sharedData.selectedGenres.join(', ') }}
            </template>
            <template v-else>
              Any
            </template>
          </span>
          <span class="icon">
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path fill="#bab1a4" d="M7 10l5 5 5-5z"/>
            </svg>
          </span>
          <span class="clear-icon" v-if="sharedData.selectedGenres.length" @click.stop="sharedData.selectedGenres = []">✕</span>
          <div class="filter-dropdown" v-if="dropdown === 'genre'">
            <div v-for="g in genres" :key="g" class="dropdown-item"
              :class="{ active: sharedData.selectedGenres.includes(g) }"
              @click.stop="toggleGenre(g)">
              {{ g }}
            </div>
          </div>
        </div>
      </div>

      <!-- Year Dropdown -->
      <div class="filter-col">
        <label class="filter-label">Year</label>
        <div class="filter-input" @click="toggleDropdown('year')">
          <span class="filter-value">{{ sharedData.selectedYear || 'Any' }}</span>
          <span class="icon">
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path fill="#bab1a4" d="M7 10l5 5 5-5z"/>
            </svg>
          </span>
          <span class="clear-icon" v-if="sharedData.selectedYear" @click.stop="sharedData.selectedYear = ''">✕</span>
          <div class="filter-dropdown" v-if="dropdown === 'year'">
            <div v-for="y in years" :key="y" class="dropdown-item"
              :class="{ active: sharedData.selectedYear === y }"
              @click.stop="selectYear(y)">
              {{ y }}
            </div>
          </div>
        </div>
      </div>

      <!-- Season Dropdown -->
      <div class="filter-col">
        <label class="filter-label">Season</label>
        <div class="filter-input" @click="toggleDropdown('season')">
          <span class="filter-value">{{ sharedData.selectedSeason || 'Any' }}</span>
          <span class="icon">
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path fill="#bab1a4" d="M7 10l5 5 5-5z"/>
            </svg>
          </span>
          <span class="clear-icon" v-if="sharedData.selectedSeason" @click.stop="sharedData.selectedSeason = ''">✕</span>
          <div class="filter-dropdown" v-if="dropdown === 'season'">
            <div v-for="s in seasons" :key="s" class="dropdown-item"
              :class="{ active: sharedData.selectedSeason === s }"
              @click.stop="selectSeason(s)">
              {{ s }}
            </div>
          </div>
        </div>
      </div>

      <!-- Format Dropdown -->
      <div class="filter-col">
        <label class="filter-label">Format</label>
        <div class="filter-input" @click="toggleDropdown('format')">
          <span class="filter-value">{{ sharedData.selectedFormat || 'Any' }}</span>
          <span class="icon">
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path fill="#bab1a4" d="M7 10l5 5 5-5z"/>
            </svg>
          </span>
          <span class="clear-icon" v-if="sharedData.selectedFormat" @click.stop="sharedData.selectedFormat = ''">✕</span>
          <div class="filter-dropdown" v-if="dropdown === 'format'">
            <div v-for="f in formats" :key="f" class="dropdown-item"
              :class="{ active: sharedData.selectedFormat === f }"
              @click.stop="selectFormat(f)">
              {{ f }}
            </div>
          </div>
        </div>
      </div>

<button class="submit-search" @click="searchAnime" :disabled="!hasFilters" aria-label="search">
  <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="50" height="50" viewBox="0 0 50 50">
    <path d="M 21 3 C 11.621094 3 4 10.621094 4 20 C 4 29.378906 11.621094 37 21 37 C 24.710938 37 28.140625 35.804688 30.9375 33.78125 L 44.09375 46.90625 L 46.90625 44.09375 L 33.90625 31.0625 C 36.460938 28.085938 38 24.222656 38 20 C 38 10.621094 30.378906 3 21 3 Z M 21 5 C 29.296875 5 36 11.703125 36 20 C 36 28.296875 29.296875 35 21 35 C 12.703125 35 6 28.296875 6 20 C 6 11.703125 12.703125 5 21 5 Z"></path>
  </svg>
  
</button>
    </div>

    <!-- Search results: Only show after search triggered and filters not cleared -->
    <div v-if="showResults" class="search-results-container">
      <h1>Search Results</h1>
      <div v-if="loading">Loading...</div>
      <div v-else-if="error">{{ error }}</div>
      <div v-else-if="results.length">
        <ul>
          <li v-for="anime in results" :key="anime.id">

            <a :href="`/anime/id/${anime.id}`" :id="anime.id">
            <img :src="anime.coverImage.large" alt="cover" width="100" />
            <div>
              <strong>{{ anime.title.romaji }}</strong> ({{ anime.season }} {{ anime.seasonYear }})
              <p>Genres: {{ anime.genres.join(', ') }}</p>
              <p>Format: {{ anime.format }}</p>
              <p>Status: {{ anime.status }}</p>
            </div>
            </a>


          </li>
        </ul>
      </div>
      <div v-else>No results found.</div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import axios from 'axios'
const baseURL = import.meta.env.VITE_API_BASE_URL;

// Props and emits
const props = defineProps(['sharedData'])
const emit = defineEmits(['update:sharedData'])

// Computed wrapper to allow v-model and mutation
const sharedData = computed({
  get: () => props.sharedData,
  set: (val) => emit('update:sharedData', val)
})

// Dropdown state
const dropdown = ref(null)

// Data
const genres = [
  'Action', 'Adventure', 'Comedy', 'Drama', 'Ecchi', 'Fantasy', 'Horror',
  'Mahou Shoujo', 'Mecha', 'Music', 'Mystery', 'Psychological', 'Romance'
]
const years = Array.from({ length: 2026 - 1950 + 1 }, (_, i) => `${2026 - i}`)
const seasons = ['Winter', 'Spring', 'Summer', 'Fall']
const formats = ['TV Show', 'Movie', 'TV Short', 'Special', 'OVA', 'ONA', 'Music']

const results = ref([])
const loading = ref(false)
const error = ref('')
const hasSearched = ref(false)

// Computed property to check if any filter is active
const hasFilters = computed(() => {
  return (
    sharedData.value.search ||
    sharedData.value.selectedGenres.length > 0 ||
    sharedData.value.selectedYear ||
    sharedData.value.selectedSeason ||
    sharedData.value.selectedFormat
  )
})

// Show results only if search has been performed and filters not cleared
const showResults = computed(() => {
  return hasSearched.value && hasFilters.value
})

async function searchAnime() {
  loading.value = true
  error.value = ''
  results.value = []

  try {
    const response = await axios.post(`${baseURL}/api/search`, {
      keyword: props.sharedData.search,
      genres: props.sharedData.selectedGenres,
      year: props.sharedData.selectedYear,
      season: props.sharedData.selectedSeason,
      format: props.sharedData.selectedFormat
    })
    results.value = response.data
    hasSearched.value = true
  } catch (err) {
    console.error(err)
    error.value = 'Failed to fetch search results.'
  } finally {
    loading.value = false
  }
}

// Methods
function toggleDropdown(type) {
  dropdown.value = dropdown.value === type ? null : type
}
function toggleGenre(genre) {
  const index = sharedData.value.selectedGenres.indexOf(genre)
  if (index > -1) {
    sharedData.value.selectedGenres.splice(index, 1) // remove
  } else {
    sharedData.value.selectedGenres.push(genre) // add
  }
}
function selectYear(year) {
  sharedData.value.selectedYear = year
  dropdown.value = null
}
function selectSeason(season) {
  sharedData.value.selectedSeason = season
  dropdown.value = null
}
function selectFormat(format) {
  sharedData.value.selectedFormat = format
  dropdown.value = null
}

// Watch for filter changes: if all filters are cleared, hide results
watch(
  hasFilters,
  (newVal) => {
    if (!newVal) {
      hasSearched.value = false
    }
  }
)
</script>

<style scoped>
@import './searching_bar.css';
</style>