<template>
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


    <button>Search</button>


  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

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
</script>

<style scoped>
@import './searching_bar.css';
</style>