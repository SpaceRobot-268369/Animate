<template>
  <component :is="currentComponent" />

  <div v-if="showLayoutComponents">
    <HomeNav />
    <Footer />
  </div>
</template>


<script setup>
import { ref, onMounted, computed } from 'vue'
import Login from './components/login.vue'
import home_page from './components/home_page.vue'
import notFound from './components/notFound.vue'


const currentPath = ref('/')

onMounted(() => {
  let normalizedPath = window.location.pathname.trim()

  if (normalizedPath === '' || normalizedPath === '/') {
    console.log('empty path')
    normalizedPath = '/home'  // fallback
  }

  currentPath.value = normalizedPath
  console.log('Detected path:', currentPath.value)

  window.addEventListener('popstate', () => {
    currentPath.value = window.location.pathname.trim()
  })
})

const routes = {
  '/home': home_page,
  '/login': Login,
}

const currentComponent = computed(() => routes[currentPath.value] || notFound)
const showLayoutComponents = computed(() => currentComponent.value === home_page)





// function goToHome() {
//   currentPage.value = 'home'
// }


</script>