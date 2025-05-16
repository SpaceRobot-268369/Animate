<template>
  <div class="login-container">
    <div class="login-left">
      <div class="login-card">
        <img src="/logo.webp" alt="AniMate Logo" class="login-logo" />

        <h2>Log in to AniMate</h2>
        <form @submit.prevent="handleSubmit" class="form-group">
          <input v-model="email" type="email" placeholder="test123@gmail.com" />
          <input v-model="password" type="password" placeholder="test456" />
          <div class="btn-group">
                <button id="user-login-button" type="submit" class="login">Log In</button>
                <button id="user-signup-button" type="button" @click="goToSignup" class="signup">Sign Up</button>
          </div>

        </form>
        <p class="guest-text" @click="enterAsGuest">Or visit as guest!</p>
      </div>
    </div>
    <div class="login-right">
      <NekoCard />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import NekoCard from './nekocard.vue'
const emit = defineEmits(['loginSuccess'])
const email = ref('')
const password = ref('')


function handleSubmit() {
  if (email.value === 'test123@gmail.com' && password.value === 'test456') {
    emit('loginSuccess')
  } else {
    alert('Invalid login')
  }
}


function enterAsGuest() {
  emit('loginSuccess') // for testing, it should emit other event instead, such as "loginAsGuest"
}


</script>

<style scoped>
@import './Login.css';
</style>