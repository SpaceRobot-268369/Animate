<template>
  <HomeNav />
  <home_section />
  <Footer />
</template>

<script setup>
import HomeNav from './HomeNav.vue'
import home_section from './home_section.vue'
import Footer from './footer.vue'
import { onMounted } from 'vue'

onMounted(async () => {
    document.title = 'AniMate - Home'
})
</script>