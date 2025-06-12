<template>
  <nav class="nav-bar">
    <div class="nav-logo">

      <a href="/"><img id="nav_web_logo" src="/logo.webp" alt="This is a web logo"></a>
      <!-- <img id="nav_web_logo" src="/logo.webp" alt="This is a web logo"> -->
       <a href="/"><span>AniMate</span></a>
      <!-- <span>AniMate</span> -->

    </div>

    <!-- <div  class="search_bar">
      <textarea name="search" id="" placeholder="type here"></textarea> 
      <input type="text" id="search_input" v-model="search_input" placeholder="Search..." />
      <button id="search_button" @click="handleSearch">Search</button>
    </div>-->

    <ul class="nav-menu">
      <li class="nav-item">
        <a href="/" tabindex="0">Home</a>
      </li>

      <li class="nav-item">
        <a href="/chatting_room" tabindex="0">Chatting Room</a>
      </li>

      <!-- <li class="nav-item dropdown">
        <span class="dropdown-toggle" @click="toggleExplore" ref="exploreToggle">
          Explore<span class="dropdown-icon">▼</span>
        </span>
        <ul class="dropdown-menu" v-show="showExplore" ref="exploreMenu">
          <li><a href="#">Characters</a></li>
          <li><a href="#">Roles</a></li>
          <li><a href="#">Chance Meeting</a></li> this is a random display of characters or roles page 
        </ul>
      </li> -->



      <li class="nav-item">
        <a href="https://github.com/UAdelaide/25S1_WDC_PG_Groups_15" tabindex="0">About</a>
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
          <img id="user_profile_img" :src="avatarSrc" alt="Profile image" referrerpolicy="no-referrer"/>
          <ul class="dropdown-menu" v-show="showDropdown">
            <li><a href="#" @click.prevent="handleLogout" tabindex="0">Logout</a></li>
            <li v-if="isAdmin"><a href="/admin" tabindex="0">Admin Panel</a></li>
            <li><a href="/my" tabindex="0">My Account</a></li>
            <li><a href="#" tabindex="0">Settings</a></li>
          </ul>
        </div>
      </li>

      <li v-if="username ==='guest'" class="nav-item dropdown">
        <a href="/login" class="login-link" tabindex="0">
               <img
                width="32"
                height="32"
                src="https://img.icons8.com/windows/32/login-rounded-right.png"
                  alt="login-rounded-right"
                />
    <span class="login-text">Login</span>
        </a>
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
const isAdmin = ref(false)
const baseURL = import.meta.env.VITE_API_BASE_URL;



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

function handleKeyNavigation(event) {
  const focusableItems = Array.from(document.querySelectorAll('.nav-menu a[tabindex="0"]'));
  const currentIndex = focusableItems.indexOf(document.activeElement);

  if (event.key === 'ArrowDown') {
    event.preventDefault();
    const nextIndex = (currentIndex + 1) % focusableItems.length;
    focusableItems[nextIndex].focus();
  } else if (event.key === 'ArrowUp') {
    event.preventDefault();
    const prevIndex = (currentIndex - 1 + focusableItems.length) % focusableItems.length;
    focusableItems[prevIndex].focus();
  } else if (event.key === 'Enter' && document.activeElement.tagName === 'A') {
    document.activeElement.click();
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
  document.addEventListener('keydown', handleKeyNavigation)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside)
  document.removeEventListener('keydown', handleKeyNavigation)
})

function handleSearch() {
  // Handle search logic here, not yet implemented
  console.log('Searching for:', search_input.value)
}

const handleLogout = async () => {
  try {
    const res = await fetch(`${baseURL}/api/auth/logout`, {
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

onMounted(async () => {
  try {
    const res = await fetch(`${baseURL}/api/my`, {
      method: 'GET',
      credentials: 'include'
    });
    if (!res.ok) {
      isGuest.value = true;
      username.value = 'guest';
      return;
    }
    const data = await res.json();
    isGuest.value = false;
    // 优先显示 username，其次显示 email 的本地部分
    username.value = data.username || data.email.split('@')[0] || 'user';
    // 处理 avatar 路径
    if (data.avatar) {
      avatarSrc.value = data.avatar.startsWith('http')
        ? data.avatar
        : `${baseURL}/uploads/avatars/${data.avatar}`;
    } else {
      avatarSrc.value = `${baseURL}/uploads/guest.png`; // 默认头像
    }
  } catch (err) {
    console.error('Error fetching profile:', err);
    isGuest.value = true;
    username.value = 'guest';
  }

  try {
    const res = await fetch(`${baseURL}/admin/auth`, {
      method: 'GET',
      credentials: 'include'
    });
    if (res.ok) {
      const response = await res.json();
      if (response.status){
        isAdmin.value = true;
      }
    } else {
      console.error('Failed to check admin status');
    }
  } catch (err) {
    console.error('Error checking admin status:', err);
  }
});


</script>