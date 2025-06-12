<template>

  <component :is="currentComponent" />

  <div v-if="showLayoutComponents">
    <!-- <HomeNav />
    <Footer /> -->
  </div>

</template>


<script setup>
import { ref, onMounted, computed, provide } from 'vue'
import login from './components/log-in.vue'
import home_page from './components/home_page.vue'
import notFound from './components/notFound.vue'
import signup from './components/signup.vue'
import myaccount from './components/MyAccount.vue'
import admin_panel from './components/admin_panel.vue'
import forbidden_access from './components/forbidden_access.vue'
import chatting_room from './components/chatting_room.vue'
import anime_page from './components/anime_page.vue'
import about from './components/about.vue'
import contact from './components/contact.vue'
import privacy from './components/privacy.vue'
import term from './components/term.vue'

//import { useDark } from "@vueuse/core";
///const isDark = useDark(); not allow


import my_profile from './components/MY.vue'
import MfaChallenge from './components/MfaChallenge.vue'




const currentPath = ref('/')
provide('currentPath', currentPath)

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
  '/mfa-challenge': MfaChallenge,
  '/my': my_profile,
  '/admin': admin_panel,
  '/forbidden': forbidden_access,
  '/chatting_room': chatting_room,
  '/anime': anime_page,
  '/about':about,
  '/contact':contact,
  '/privacy':privacy,
  '/term':term
}
const dynamicRoutes = [
  { pattern: /^\/anime\/id\/\d+$/, component: anime_page },
];

// const currentComponent = computed(() => routes[currentPath.value] || notFound)

const currentComponent = computed(() => {
  // Try static match first
  const staticComponent = routes[currentPath.value];
  if (staticComponent) {
    return staticComponent;
  }

  // Try dynamic match
  for (const route of dynamicRoutes) {
    if (route.pattern.test(currentPath.value)) {
      return route.component;
    }
  }

  return notFound;
});

const showLayoutComponents = computed(() => currentComponent.value === home_page)


const isDarkMode = ref(false);

onMounted(() => {
  const saved = localStorage.getItem('theme');
  if (saved === 'dark') {
    isDarkMode.value = true;
    document.documentElement.classList.add('dark');
  }
});

function toggleTheme() {
  isDarkMode.value = !isDarkMode.value
  document.documentElement.classList.toggle('dark', isDarkMode.value)
  localStorage.setItem('theme', isDarkMode.value ? 'dark' : 'light')
}

provide('isDarkMode', isDarkMode);
provide('toggleTheme', toggleTheme);
</script>