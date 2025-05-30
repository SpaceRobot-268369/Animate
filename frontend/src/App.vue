<template>
  <component :is="currentComponent" />

  <div v-if="showLayoutComponents">
    <!-- <HomeNav />
    <Footer /> -->
  </div>

</template>


<script setup>
import { ref, onMounted, computed } from 'vue'
import login from './components/log-in.vue'
import home_page from './components/home_page.vue'
import notFound from './components/notFound.vue'
import signup from './components/signup.vue'
import myaccount from './components/MyAccount.vue'
import admin_panel from './components/admin_panel.vue'
import forbidden_access from './components/forbidden_access.vue'
import chatting_room from './components/chatting_room.vue'
import anime_page from './components/anime_page.vue'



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
  '/login': login,
  '/signup': signup,
  '/my-account': myaccount,
  '/admin': admin_panel,
  '/forbidden': forbidden_access,
  '/chatting_room': chatting_room,
  '/anime': anime_page
}

const currentComponent = computed(() => routes[currentPath.value] || notFound)
const showLayoutComponents = computed(() => currentComponent.value === home_page)



</script>