<template>
  <div class="filter-bar">
    <!-- Search -->
    <div class="filter-col">
      <label class="filter-label">Search</label>
      <div class="filter-input search-input">
        <span class="icon"><svg width="22" height="22" viewBox="0 0 22 22"><path fill="#bab1a4" d="M14.45 13.05l3.77 3.77a1 1 0 1 1-1.42 1.42l-3.77-3.77A6.96 6.96 0 0 1 8 15a7 7 0 1 1 7-7c0 1.66-.57 3.19-1.55 4.38zM8 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10z"></path></svg></span>
        <input type="text" v-model="search" placeholder="" />
      </div>
    </div>
    <!-- Genres Dropdown -->
    <div class="filter-col">
      <label class="filter-label">Genres</label>
      <div class="filter-input" @click="toggleDropdown('genre')">
        <span class="filter-value">{{ selectedGenre || 'Any' }}</span>
        <span class="icon"><svg width="18" height="18" viewBox="0 0 24 24"><path fill="#bab1a4" d="M7 10l5 5 5-5z"/></svg></span>
        <div class="filter-dropdown" v-if="dropdown === 'genre'">
          <div class="dropdown-title">GENRES</div>
          <div
            v-for="g in genres"
            :key="g"
            class="dropdown-item"
            :class="{ active: selectedGenre === g }"
            @click.stop="selectGenre(g)"
          >{{ g }}</div>
        </div>
      </div>
    </div>
    <!-- Year Dropdown -->
    <div class="filter-col">
      <label class="filter-label">Year</label>
      <div class="filter-input" @click="toggleDropdown('year')">
        <span class="filter-value">{{ selectedYear || 'Any' }}</span>
        <span class="icon"><svg width="18" height="18" viewBox="0 0 24 24"><path fill="#bab1a4" d="M7 10l5 5 5-5z"/></svg></span>
        <div class="filter-dropdown" v-if="dropdown === 'year'">
          <div
            v-for="y in years"
            :key="y"
            class="dropdown-item"
            :class="{ active: selectedYear === y }"
            @click.stop="selectYear(y)"
          >{{ y }}</div>
        </div>
      </div>
    </div>
    <!-- Season Dropdown -->
    <div class="filter-col">
      <label class="filter-label">Season</label>
      <div class="filter-input" @click="toggleDropdown('season')">
        <span class="filter-value">{{ selectedSeason || 'Any' }}</span>
        <span class="icon"><svg width="18" height="18" viewBox="0 0 24 24"><path fill="#bab1a4" d="M7 10l5 5 5-5z"/></svg></span>
        <div class="filter-dropdown" v-if="dropdown === 'season'">
          <div
            v-for="s in seasons"
            :key="s"
            class="dropdown-item"
            :class="{ active: selectedSeason === s }"
            @click.stop="selectSeason(s)"
          >{{ s }}</div>
        </div>
      </div>
    </div>
    <!-- Format Dropdown -->
    <div class="filter-col">
      <label class="filter-label">Format</label>
      <div class="filter-input" @click="toggleDropdown('format')">
        <span class="filter-value">{{ selectedFormat || 'Any' }}</span>
        <span class="icon"><svg width="18" height="18" viewBox="0 0 24 24"><path fill="#bab1a4" d="M7 10l5 5 5-5z"/></svg></span>
        <div class="filter-dropdown" v-if="dropdown === 'format'">
          <div
            v-for="f in formats"
            :key="f"
            class="dropdown-item"
            :class="{ active: selectedFormat === f }"
            @click.stop="selectFormat(f)"
          >{{ f }}</div>
        </div>
      </div>
    </div>
    <!-- Settings Button -->
    <div class="filter-col filter-settings">
      <div class="filter-icon-btn">
        <svg width="25" height="25" viewBox="0 0 24 24"><path fill="#bab1a4" d="M3 17v2h6v-2H3zm0-6v2h12v-2H3zm0-6v2h18V5H3z"/></svg>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount ,computed} from 'vue'

const search = ref('')
const genres = [
  'Action', 'Adventure', 'Comedy', 'Drama', 'Ecchi', 'Fantasy', 'Horror',
  'Mahou Shoujo', 'Mecha', 'Music', 'Mystery', 'Psychological', 'Romance'
]
const allYears = Array.from({ length: 2026 - 1980 + 1 }, (_, i) => 2026 - i);

const years = computed(() => {
  const cutoff = 2020;
  const filtered = allYears.filter(y => y >= cutoff);
  filtered.push('Before 2020');
  return filtered;
});

const seasons = ['Winter', 'Spring', 'Summer', 'Fall']
const formats = ['TV Show', 'Movie', 'TV Short', 'Special', 'OVA', 'ONA', 'Music']

const selectedGenre = ref('')
const selectedYear = ref('')
const selectedSeason = ref('')
const selectedFormat = ref('')

const dropdown = ref(null)

function toggleDropdown(type) {
  dropdown.value = dropdown.value === type ? null : type
}
function selectGenre(g) {
  selectedGenre.value = g
  dropdown.value = null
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

// Close dropdown on outside click
function onClickOutside(e) {
  if (!e.target.closest('.filter-input')) dropdown.value = null
}
onMounted(() => document.addEventListener('click', onClickOutside))
onBeforeUnmount(() => document.removeEventListener('click', onClickOutside))
</script>


<style scoped>
@import './searching_bar.css';
</style>
