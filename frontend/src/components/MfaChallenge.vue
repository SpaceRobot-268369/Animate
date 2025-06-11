<template>
  <div class="mfa-challenge">
    <h2>Two-Factor Authentication Required</h2>
    <p>Enter the 6-digit code from your authenticator app:</p>
    <input v-model="token" placeholder="123456" maxlength="6"/>
    <button @click="submitCode">Verify</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const token = ref('')
const baseURL = import.meta.env.VITE_API_BASE_URL;

async function submitCode() {
  try {
    const res = await fetch(`${baseURL}/api/mfa/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ token: token.value })
    })
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      alert(err.error || 'Verification failed.');
      return;
    }
    const data = await res.json()
    if (data.success) {
      window.location.href = '/home'
    } else {
      alert('Invalid code, please try again.')
    }
  } catch (err) {
    console.error(err)
  }
}
</script>

<style scoped>
.mfa-challenge {
  max-width: 400px;
  margin: 50px auto;
  text-align: center;
}
input {
  width: 100%;
  padding: 8px;
  margin: 12px 0;
}
button {
  padding: 8px 16px;
}
</style>