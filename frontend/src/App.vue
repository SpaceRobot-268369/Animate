<template>
  <Login v-if="currentPage === 'login'" @loginSuccess="goToHome" />
  <div v-else >
    <HomeNav />
    <Home />
    <Footer />
  </div>
</template>


<script setup>
import { ref } from 'vue'
import Login from './components/Login.vue'
import Home from './components/Home.vue'
import HomeNav from './components/HomeNav.vue'
import Footer from './components/Footer.vue'


const currentPage = ref('login') //

function goToHome() {
  currentPage.value = 'home'
}
</script>