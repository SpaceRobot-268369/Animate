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
import { ref, onMounted, onBeforeUnmount } from 'vue'

const search = ref('')
const genres = [
  'Action', 'Adventure', 'Comedy', 'Drama', 'Ecchi', 'Fantasy', 'Horror',
  'Mahou Shoujo', 'Mecha', 'Music', 'Mystery', 'Psychological', 'Romance'
]
const years = Array.from({ length: 2026 - 1950 + 1 }, (_, i) => `${2026 - i}`)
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

<style>
.filter-bar {
  display: flex;
  align-items: flex-end;
  justify-content: center;
  gap: 32px;
  /* background: #232427; */
  border-radius: 18px;
  padding: 34px 36px 24px 36px;
  margin: 0 auto 38px auto;
  max-width: 1240px;
  box-shadow: 0 3px 24px 0 #00000026;
  z-index: 100;
  position: relative;
}
.filter-col {
  display: flex;
  flex-direction: column;
  flex: 1 1 120px;
  min-width: 110px;
  position: relative;
}
.filter-label {
  font-size: 1.12rem;
  color: #ede7df;
  font-weight: 700;
  margin-bottom: 11px;
  letter-spacing: 0.01em;
}
.filter-input {
  background: #1c1d1e;
  border-radius: 12px;
  display: flex;
  align-items: center;
  min-height: 45px;
  padding: 0 20px;
  font-size: 1.15rem;
  color: #bab1a4;
  box-shadow: 0 2px 16px 0 #0003;
  font-weight: 600;
  transition: box-shadow .12s;
  cursor: pointer;
  position: relative;
}
.filter-input:focus-within, .filter-input:hover {
  box-shadow: 0 3px 20px 0 #0e1a20cc;
}
.filter-input input {
  background: transparent;
  border: none;
  color: #ece3d8;
  outline: none;
  font-size: 1.14rem;
  font-weight: 600;
  padding: 8px 0 8px 8px;
  width: 110px;
}
.filter-input.search-input {
  cursor: text;
}
.icon {
  display: flex;
  align-items: center;
  margin-right: 10px;
}
.filter-value {
  flex: 1;
  color: #bab1a4;
}
.filter-settings {
  min-width: 58px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}
.filter-icon-btn {
  background: #232427;
  border-radius: 12px;
  width: 52px;
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 3px 20px 0 #0004;
  cursor: pointer;
  transition: background .16s, box-shadow .12s;
}
.filter-icon-btn:hover {
  background: #292a2e;
  box-shadow: 0 5px 30px 0 #0006;
}
.filter-dropdown {
  position: absolute;
  left: 0;
  top: 56px;
  min-width: 220px;
  background: #191a1e;
  box-shadow: 0 8px 32px #000a, 0 1.5px 8px #1125;
  border-radius: 14px;
  z-index: 99;
  padding: 18px 0;
  display: flex;
  flex-direction: column;
  animation: fadeInDropdown .13s;
}
@keyframes fadeInDropdown {
  from { opacity: 0; transform: translateY(-10px);}
  to { opacity: 1; transform: translateY(0);}
}
.dropdown-title {
  font-size: 1.03rem;
  color: #bdb6aa;
  font-weight: 900;
  padding: 2px 24px 12px 24px;
  letter-spacing: .01em;
  pointer-events: none;
}
.dropdown-item {
  color: #e4decf;
  font-size: 1.09rem;
  font-weight: 600;
  padding: 9px 24px;
  border-radius: 7px;
  transition: background .12s, color .11s;
  cursor: pointer;
}
.dropdown-item.active,
.dropdown-item:hover {
  background: #26283a;
  color: #ffe082;
}
::-webkit-scrollbar {
  display: none;
}
@media (max-width: 900px) {
  .filter-bar {
    flex-wrap: wrap;
    gap: 18px;
    padding: 24px 8px 14px 8px;
  }
  .filter-col {
    min-width: 160px;
  }
}
@media (max-width: 650px) {
  .filter-bar {
    flex-direction: column;
    gap: 18px;
    padding: 16px 6px 10px 6px;
  }
}
</style>