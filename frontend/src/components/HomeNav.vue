<template>
  <nav class="nav-bar">
    <div class="nav-logo">

      <a href="/"><img id="nav_web_logo" src="/logo.webp" alt="This is a web logo"></a>
      <!-- <img id="nav_web_logo" src="/logo.webp" alt="This is a web logo"> -->
       <a href="/"><span>AniMate</span></a>
      <!-- <span>AniMate</span> -->

    </div>

    <div  class="search_bar">
      <!-- <textarea name="search" id="" placeholder="type here"></textarea> -->
      <input type="text" id="search_input" v-model="search_input" placeholder="Search..." />
      <button id="search_button" @click="handleSearch">Search</button>
    </div>

    <ul class="nav-menu">
      <li class="nav-item">
        <a href="/">Home</a>
      </li>

      <li class="nav-item">
        <a href="/chatting_room">Chatting Room</a>
      </li>

      <li class="nav-item dropdown">
        <span class="dropdown-toggle" @click="toggleExplore" ref="exploreToggle">Explore ▼</span>
        <ul class="dropdown-menu" v-show="showExplore" ref="exploreMenu">
          <li><a href="#">Characters</a></li>
          <li><a href="#">Roles</a></li>
          <li><a href="#">Chance Meeting</a></li> <!-- this is a random display of characters or roles page -->
        </ul>
      </li>



      <li class="nav-item">
        <a href="/about">About</a>
      </li>

      <!-- <li v-if="username!=='guest'" class="nav-item dropdown">
        <img id="user_profile_img" src="http://example.com" alt="This is a profile image" /> -->
        <!-- <ul class="dropdown-menu">
          <li><a href="#">My Account</a></li>
          <li><a href="#">Settings</a></li>
          <li><a href="#">Logout</a></li>
        </ul>
      </li> -->

      <li v-if="username !== 'guest'" class="nav-item">
        <div class="profile-wrapper" @click="showDropdown = !showDropdown">
          <img id="user_profile_img" :src="avatarSrc" alt="Profile image" />

          <ul class="dropdown-menu" v-show="showDropdown">
            <li><a href="#" @click.prevent="handleLogout">Logout</a></li>
            <li><a href="/my-account">My Account</a></li>
            <li><a href="#">Settings</a></li>
          </ul>
        </div>
      </li>

      <li v-if="username ==='guest'" class="nav-item dropdown">
        <a href="/login"><button type="button" class="loginbtn">Login</button></a>
      </li>
    </ul>
  </nav>
</template>



<style scoped>
@import './HomeNav.css';
</style>


<script setup>
const showDropdown = ref(false);
import { onMounted, ref , onBeforeUnmount } from 'vue'
const search_input = ref('') // for testing
const avatarSrc = ref('');



const showExplore = ref(false)
const exploreMenu = ref(null)
const exploreToggle = ref(null)



function extractNameFromEmail(email) {
  if (!email || typeof email !== 'string') return 'guest';
  return email.split('@')[0];
}

function toggleExplore() {
  showExplore.value = !showExplore.value
}
function handleClickOutside(event) {
  if (
    exploreMenu.value &&
    exploreToggle.value &&
    !exploreMenu.value.contains(event.target) &&
    !exploreToggle.value.contains(event.target)
  ) {
    showExplore.value = false
  }
}
onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside)
})



function handleSearch() {
  // Handle search logic here, not yet implemented
  console.log('Searching for:', search_input.value)
}


const handleLogout = async () => {
  try {
    const res = await fetch('http://localhost:3000/api/auth/logout', {
      method: 'GET',
      credentials: 'include', // important to include session cookie
    });

    if (res.ok) {
      alert('👋 Logged out!');
      window.location.href = '/'; // redirect to homepage
    } else {
      console.error('Logout failed');
    }
  } catch (err) {
    console.error('Logout error:', err);
  }
};


const isGuest = ref(false)       // if guest
const username = ref('guest') // for testing

onMounted(() => {
  fetch('http://localhost:3000/api/auth/status', {
    method: 'GET',
    credentials: 'include' // important to send session cookie
  })
    .then(res => res.json())
    .then(data => {
      if (data.loggedIn) {
        isGuest.value = false;
        username.value = data.user;
        console.log('✅ Logged in as:', username.value);

        
        // Fetch user profile image if available
        fetch('http://localhost:3000/api/get_avatar', {
          credentials: 'include'
        })
          .then(res => res.blob())
          .then(blob => {
            avatarSrc.value = URL.createObjectURL(blob);
          })
          .catch(err => {
            console.error('❌ Failed to load avatar image:', err);
          });

      } else {
        isGuest.value = true;
        username.value = 'guest'
        console.log('⚠️ Not logged in');
      }
    })
    .catch(err => {
      console.error('❌ Failed to fetch login status:', err);
    });
});



</script>