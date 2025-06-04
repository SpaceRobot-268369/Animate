<template>
    <footer class="site-footer">
    <button @click="toggleDark()">
      {{ isDark ? 'DarkMode 🌙' : 'LightMode 🌞' }}
    </button>
    <!--<p>in the light mode, this button will display ☀️, otherwise 🌙. the web should be able to auto-detect the system setting</p>-->
    <div class="footer-links">
      <a href="#">About</a> |
      <a href="#">Contact</a> |
      <a href="#">Privacy Policy</a> |
      <a href="#">Terms of Service</a>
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
import { ref, onMounted } from 'vue';
import { useDark, useToggle } from "@vueuse/core";
const isDark = useDark();
const toggleDark = useToggle(isDark);



/* onMounted(() => {
 
  const savedMode = localStorage.getItem('theme');
  if (savedMode === 'dark') {
    isDarkMode.value = true;
    document.querySelector('.home-container')?.classList.add('dark-mode');
    document.querySelector('.home-header')?.classList.add('dark-mode');
  }
});
function toggleTheme() {
  isDarkMode.value = !isDarkMode.value;
  const container = document.querySelector('.home-container');
  const header=document.querySelector('.home-header');
  if (isDarkMode.value) {
    container?.classList.add('dark-mode');
    header?.classList.add('dark-mode');
    localStorage.setItem('theme', 'dark');
  } else {
    container?.classList.remove('dark-mode');
    header?.classList.remove('dark-mode')
    localStorage.setItem('theme', 'light');
  }
}

 */



</script>