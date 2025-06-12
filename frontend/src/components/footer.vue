<template>
    <footer class="site-footer">
    <button @click="toggleTheme" class="theme-toggle-btn">
      
      <span class="material-symbols-outlined">
        {{ isDarkMode ? 'dark_mode' : 'light_mode' }}
        </span>
    </button>
    <!--<p>in the light mode, this button will display ☀️, otherwise 🌙. the web should be able to auto-detect the system setting</p>-->
    <div class="footer-links">
      <a href="https://github.com/UAdelaide/25S1_WDC_PG_Groups_15">About</a> |
      <a href="/contact">Contact</a> |
      <a href="/privacy">Privacy Policy</a> |
      <a href="/term">Terms of Service</a>
    </div>
    <div class="footer-copy">
      © 2025 My Website. All rights reserved.
    </div>

  </footer>
</template>


<style scoped>
@import './footer.css';
</style>

<script setup>
import { inject ,onMounted} from 'vue';

const isDarkMode = inject('isDarkMode'); 
const toggleTheme = inject('toggleTheme');

//testing
onMounted(() => {
  console.log('isDarkMode.value:', isDarkMode?.value)
})
</script>