<template>
  <div class="home-container">
    <header class="home-header">
      <h1>Welcome to AniMate!</h1>

      <p>session_content: {{ session_content }}</p>
      <p v-if="isGuest">You are browsing as a guest.</p>
      <p v-else>Hello, {{ username }} 👋</p>


    </header>

    <main class="home-main">
      <section class="cards">
        <h2>Daily Recommendation</h2>
        <div class="card">
          <a href="/anime"><img class="show_example" src="https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx178680-nIAhCizY46ZU.jpg" alt="example image 1" /></a>
          <a href="/anime"><img class="show_example" src="https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx178680-nIAhCizY46ZU.jpg" alt="example image 1" /></a>
          <a href="/anime"><img class="show_example" src="https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx178680-nIAhCizY46ZU.jpg" alt="example image 1" /></a>
        </div>

        <h2>Animation</h2>
        <h3>Weekly</h3>
        <div class="card">
          <img class="show_example" src="http://www.example.com" alt="example image 1" />
          <img class="show_example" src="http://www.example.com" alt="example image 2" />
          <img class="show_example" src="http://www.example.com" alt="example image 2" />
        </div>

        <h3>The best of the year</h3>
        <div class="card">
          <img class="show_example" src="http://www.example.com" alt="example image 1" />
          <img class="show_example" src="http://www.example.com" alt="example image 2" />
          <img class="show_example" src="http://www.example.com" alt="example image 2" />
        </div>

        <h2>Anime Roles</h2>
        <div class="card">
          <img class="role_example" src="http://www.example.com" alt="example image 1" />
          <img class="role_example" src="http://www.example.com" alt="example image 2" />
          <img class="role_example" src="http://www.example.com" alt="example image 2" />
        </div>


      </section>
    </main>
  </div>
</template>


<script setup>
import { ref, onMounted } from 'vue';


const isGuest = ref(false)// if guest
const avatar = ref('');       
const username = ref('guest') // for testing
const session_content = ref([])

function extractNameFromEmail(email) {
  if (!email || typeof email !== 'string') return 'guest';
  return email.split('@')[0];
}
onMounted(() => {
  get_session()

  fetch('http://139.84.201.140:3000/api/auth/status', {
    method: 'GET',
    credentials: 'include' // important to send session cookie
  })
    .then(res => res.json())
    .then(data => {
      if (data.loggedIn) {
        isGuest.value = false;
        // if login with third party auth
        if (data.user.email && !data.user.username){
          username.value = extractNameFromEmail(data.user.email);
        }else{
          username.value = data.user.username;
          avatar.value = data.user.avatar;
        }
        avatar.value = data.user.avatar; 
        console.log('✅ Logged in as:', username.value);
      } else {
        isGuest.value = true;
        console.log('⚠️ Not logged in');
      }
    })
    .catch(err => {
      console.error('❌ Failed to fetch login status:', err);
    });
});

async function get_session(){
  fetch('http://139.84.201.140:3000/api/session', {
    method: 'GET',
    credentials: 'include'
  })
    .then(res => res.json())
    .then(data => {
      session_content.value = data
    })
    .catch(err => {
      console.error('❌ Failed to fetch session:', err);
    });



}





</script>

<style scoped>
@import './home_section.css';
</style>