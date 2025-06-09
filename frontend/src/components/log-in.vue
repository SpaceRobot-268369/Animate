<template>
  <div class="login-container">
    <div class="login-left">
      <div class="login-card">
        <img src="/logo.webp" alt="AniMate Logo" class="login-logo" />
        <h2>Log in to AniMate</h2>
        <form @submit.prevent="handleSubmit" class="form-group">
          <template v-if="!mfaRequired">
            <input v-model="email" type="email" placeholder="test123@gmail.com" />
            <input v-model="password" type="password" placeholder="test456" />
            <div class="btn-group">
              <button id="user-login-button" type="submit" class="login">Log In</button>
              <a href="/signup"><button id="user-signtton" type="button" class="signup">Sign Up</button></a>
            </div>
          </template>
          <template v-else>
            <p>Please enter the 6-digit code from your authenticator app:</p>
            <input v-model="mfaToken" type="text" placeholder="123456" />
            <div class="btn-group">
              <button id="mfa-verify-button" type="button" @click="verifyMfa" class="login">Verify Code</button>
            </div>
          </template>
        </form>
        <div class ="alt_loging" >
         
        

         <p class="orstring">＿＿＿＿＿＿＿＿＿＿＿ Or ＿＿＿＿＿＿＿＿＿＿＿＿</p>
         <button class="alt_login" @click="redirect_to_google_auth" >
               <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
               alt="Google logo" width="20" height="20">
              Continue with Google
         </button>
         <a href="/" class="guest-text"> Visit As Guest!</a>



        </div>

      </div>
    </div>
    <div class="login-right">
      <NekoCard />
    </div>
  </div>
</template>


<script setup>
import { ref, onMounted } from 'vue'
import NekoCard from './nekocard.vue'
// const emit = defineEmits(['loginSuccess'])
const email = ref('')
const password = ref('')

const mfaRequired = ref(false);
const mfaToken = ref('');

onMounted(() => {
  document.title = 'AniMate - Login'
  
})


async function handleSubmit() {
  try {
    console.log('Trying login with:', email.value, password.value);
    const loginRes = await fetch('http://localhost:3000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({
        email: email.value,
        password: password.value
      })
    });
    const loginData = await loginRes.json();
    if (loginData.mfaRequired) {
      mfaRequired.value = true;
      return; // wait for MFA token
    }
    // No MFA required or login success
    const statusRes = await fetch('http://localhost:3000/api/auth/status', {
      method: 'GET',
      credentials: 'include'
    });
    const statusData = await statusRes.json();
    if (statusData.loggedIn) {
      console.log('Login successful');
      window.location.href = '/home';
    } else {
      alert('⚠️ Incorrect email or password, or suspended by admin.');
    }
  } catch (err) {
    console.error(err);
  }
}

async function verifyMfa() {
  try {
    const res = await fetch('http://localhost:3000/api/mfa/verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ token: mfaToken.value })
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      alert(err.error || 'Verification failed.');
      return;
    }
    const data = await res.json();
    if (data.success) {
      window.location.href = '/home';
    } else {
      alert('Invalid MFA token, please try again.');
    }
  } catch (err) {
    console.error(err);
  }
}


async function redirect_to_google_auth() {
  window.location.href='http://localhost:3000/auth/google'
}


</script>

<style scoped>
@import './log-in.css';
</style>