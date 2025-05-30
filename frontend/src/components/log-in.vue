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
                <a href="/signup"><button id="user-signtton" type="button" class="signup">Sign Up</button></a>
          </div>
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
import { ref, onMounted} from 'vue'
import NekoCard from './nekocard.vue'
// const emit = defineEmits(['loginSuccess'])
const email = ref('')
const password = ref('')


// function handleSubmit() {
//   if (email.value === 'test123@gmail.com' && password.value === 'test456') {
//     emit('loginSuccess')
//   } else {
//     alert('Invalid login')
//   }
// }


onMounted(() => {
  document.title = 'AniMate - Login'
  
})


async function handleSubmit() {
  try {
    console.log('Trying login with:', email.value, password.value)
    await fetch('http://139.84.201.140:3000/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      credentials: 'include',
      body: JSON.stringify({
        email: email.value,
        password: password.value
      })
    })
    const res = await fetch('http://139.84.201.140:3000/api/auth/status', {
      method: 'GET',
      credentials: 'include'
    })
    const data = await res.json()
    
    if (data.loggedIn) {
      console.log('Login successful')
      window.location.href = '/home'
    } else {
      alert(`⚠️ Incorrect email or password. Or, suspended by admin. \nLogin failed. Please try again.`)
    }
  }
  catch (err) {
    console.error(err)
  }
}


async function redirect_to_google_auth() {
  window.location.href='http://139.84.201.140:3000/auth/google'
}


</script>

<style scoped>
@import './log-in.css';
</style>