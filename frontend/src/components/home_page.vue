<template>
  <div class="background">
    <HomeNav />
    <searching_bar />
    <home_section />
    <Footer />
  </div>
</template>

<style>
.dark .background {
    background-color:#1c1d24;
}

</style>

<script setup>
import HomeNav from './HomeNav.vue'
import home_section from './home_section.vue'
import Footer from './footer.vue'
import searching_bar from './searching_bar.vue'

import { onMounted } from 'vue'

onMounted(async () => {
    document.title = 'AniMate - Home'
})
</script>