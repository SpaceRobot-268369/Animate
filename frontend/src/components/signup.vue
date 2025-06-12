<template>
  <div class="container">
    <div class="form-card">
      <img src="/logo.webp" alt="AniMate Logo" class="logo" />
      <h2>Create Your AniMate Account</h2>
      <form @submit.prevent="handleSubmit" enctype="multipart/form-data">
        <input v-model="form.username" type="text" name="username" placeholder="Username" required />
        <input v-model="form.email" type="email" name="email" placeholder="Email" required />
        <input v-model="form.password" type="password" name="password" placeholder="Password" required />
        <p v-if="form.password && !validPassword" style="color:red; font-size:0.9em;">
          Password must include at least one uppercase letter, one lowercase letter, one digit, and be at least 5 characters long.
        </p>
        <input v-model="form.confirmPassword" type="password" name="confirmPassword" placeholder="Re-enter the Password" required />
        <p>select ur avatar</p>
        <input ref="avatar" type="file" name="avatar" accept="image/*"/>

        <div class="captcha-group">
          <canvas
            id="captcha"
            width="120"
            height="40"
            title="Click to refresh"
            @click="refreshCaptcha"
          ></canvas>
          <input
            v-model="form.captchaInput"
            type="text"
            class="captcha-input"
            placeholder="Enter CAPTCHA"
            required
          />
        </div>

        <button 
          type="submit" 
          :disabled="!validPassword || form.password !== form.confirmPassword"
        >
          Register
        </button>
        <a href="/login" class="back-link">← Back to Login</a>
      </form>
    </div>
  </div>
</template>


<script setup>
import { ref, computed, onMounted } from 'vue';

const baseURL = import.meta.env.VITE_API_BASE_URL;

const form = ref({
  username: '',
  email: '',
  password: '',
  confirmPassword: '',
  captchaInput: '',
});

const captchaText = ref('');
const avatar = ref(null);

onMounted(() => {
  document.title = 'AniMate - signup';
  refreshCaptcha();
});

const validPassword = computed(() => {
  const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{5,}$/;
  return regex.test(form.value.password);
});

function generateCaptcha() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
  let code = '';
  for (let i = 0; i < 5; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

function drawCaptcha(text) {
  const canvas = document.getElementById('captcha');
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#f3e8ff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.font = '24px sans-serif';
  ctx.fillStyle = '#7c3aed';
  ctx.fillText(text, 10, 30);
}

function refreshCaptcha() {
  captchaText.value = generateCaptcha();
  drawCaptcha(captchaText.value);
}

async function handleSubmit() {
  if (form.value.captchaInput.trim() !== captchaText.value) {
    alert('❌ CAPTCHA incorrect! Try again.');
    refreshCaptcha();
    return;
  }

  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{5,}$/;
  if (!passwordRegex.test(form.value.password)) {
    alert('❌ Password must include at least one uppercase letter, one lowercase letter, one digit, and be at least 5 characters long.');
    return;
  }

  if (form.value.password !== form.value.confirmPassword) {
    alert('❌ Passwords do not match!');
    return;
  }

  const body = {
    username: form.value.username,
    email: form.value.email,
    password: form.value.password,
    confirmPassword: form.value.confirmPassword,
    avatar: avatar.value?.files[0]?.name || '',
  };

  try {
    const response = await fetch(`${baseURL}/api/auth/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    const result = await response.json();
    if (response.ok) {
      alert('✅ Registered successfully!');

      await fetch(`${baseURL}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify({
          email: form.value.email,
          password: form.value.password
        })
      });

      const statusRes = await fetch(`${baseURL}/api/auth/status`, {
        method: 'GET',
        credentials: 'include'
      });

      const statusData = await statusRes.json();
      if (statusData.user?.username === form.value.username) {
        window.location.href = '/home';
      }

    } else {
      alert('⚠️ Register failed: ' + result.error);
      refreshCaptcha();
    }

  } catch (err) {
    console.error('Registration error:', err);
  }
}
</script>

<style scoped>
@import './signup.css';
</style>