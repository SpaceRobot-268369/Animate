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
        <input type="text" v-model="search" placeholder="Search anime..." />
        <span class="clear-icon" v-if="search" @click="search = ''">✕</span>
      </div>
    </div>

    <!-- Genres Dropdown -->
    <div class="filter-col">
      <label class="filter-label">Genres</label>
      <div class="filter-input" @click="toggleDropdown('genre')">
        <span class="filter-value">
          <template v-if="selectedGenres.length">
            {{ selectedGenres.join(', ') }}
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
        <span class="clear-icon" v-if="selectedGenres.length" @click.stop="selectedGenres = []">✕</span>
        <div class="filter-dropdown" v-if="dropdown === 'genre'">
          <div v-for="g in genres" :key="g" class="dropdown-item"
            :class="{ active: selectedGenres.includes(g) }"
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
        <span class="filter-value">{{ selectedYear || 'Any' }}</span>
        <span class="icon">
          <svg width="18" height="18" viewBox="0 0 24 24">
            <path fill="#bab1a4" d="M7 10l5 5 5-5z"/>
          </svg>
        </span>
        <span class="clear-icon" v-if="selectedYear" @click.stop="selectedYear = ''">✕</span>
        <div class="filter-dropdown" v-if="dropdown === 'year'">
          <div v-for="y in years" :key="y" class="dropdown-item"
            :class="{ active: selectedYear === y }"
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
        <span class="filter-value">{{ selectedSeason || 'Any' }}</span>
        <span class="icon">
          <svg width="18" height="18" viewBox="0 0 24 24">
            <path fill="#bab1a4" d="M7 10l5 5 5-5z"/>
          </svg>
        </span>
        <span class="clear-icon" v-if="selectedSeason" @click.stop="selectedSeason = ''">✕</span>
        <div class="filter-dropdown" v-if="dropdown === 'season'">
          <div v-for="s in seasons" :key="s" class="dropdown-item"
            :class="{ active: selectedSeason === s }"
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
        <span class="filter-value">{{ selectedFormat || 'Any' }}</span>
        <span class="icon">
          <svg width="18" height="18" viewBox="0 0 24 24">
            <path fill="#bab1a4" d="M7 10l5 5 5-5z"/>
          </svg>
        </span>
        <span class="clear-icon" v-if="selectedFormat" @click.stop="selectedFormat = ''">✕</span>
        <div class="filter-dropdown" v-if="dropdown === 'format'">
          <div v-for="f in formats" :key="f" class="dropdown-item"
            :class="{ active: selectedFormat === f }"
            @click.stop="selectFormat(f)">
            {{ f }}
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref } from 'vue'

const search = ref('')
const genres = [
  'Action', 'Adventure', 'Comedy', 'Drama', 'Ecchi', 'Fantasy', 'Horror',
  'Mahou Shoujo', 'Mecha', 'Music', 'Mystery', 'Psychological', 'Romance'
]
const years = Array.from({ length: 2026 - 1950 + 1 }, (_, i) => `${2026 - i}`)
const seasons = ['Winter', 'Spring', 'Summer', 'Fall']
const formats = ['TV Show', 'Movie', 'TV Short', 'Special', 'OVA', 'ONA', 'Music']

const selectedGenres = ref([]) // 🆕 Multiple genre selection
const selectedYear = ref('')
const selectedSeason = ref('')
const selectedFormat = ref('')
const dropdown = ref(null)

function toggleDropdown(type) {
  dropdown.value = dropdown.value === type ? null : type
}
function toggleGenre(g) {
  if (selectedGenres.value.includes(g)) {
    selectedGenres.value = selectedGenres.value.filter(genre => genre !== g)
  } else {
    selectedGenres.value.push(g)
  }
}
function selectYear(y) {
  selectedYear.value = y
  dropdown.value = null
}
function selectSeason(s) {
  selectedSeason.value = s
  dropdown.value = null
}
function selectFormat(f) {
  selectedFormat.value = f
  dropdown.value = null
}
</script>




<style scoped>
@import './searching_bar.css';
</style>