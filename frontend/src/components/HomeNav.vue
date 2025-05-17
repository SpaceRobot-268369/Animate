<template>
  <nav class="nav-bar">
    <div class="nav-logo">

      <a href="/"><img id="nav_web_logo" src="/logo.webp" alt="This is a web logo"></a>
      <!-- <img id="nav_web_logo" src="/logo.webp" alt="This is a web logo"> -->
       <a href="/"><span>AniMate</span></a>
      <!-- <span>AniMate</span> -->

    </div>

    <div>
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
        <span>Explore ▾</span>
        <ul class="dropdown-menu">
          <li><a href="#">Characters</a></li>
          <li><a href="#">Roles</a></li>
          <li><a href="#">Chance Meeting</a></li> <!-- this is a random display of characters or roles page -->
        </ul>
      </li>

      <li class="nav-item">
        <a href="/about">About</a>
      </li>

      <li class="nav-item dropdown">
        <img id="user_profile_img" src="http://example.com" alt="This is a profile image" />
        <!-- <span>Profile ▾</span> -->
        <ul class="dropdown-menu">
          <li><a href="#">My Account</a></li>
          <li><a href="#">Settings</a></li>
          <li><a href="#">Logout</a></li>
        </ul>
      </li>
    </ul>
  </nav>
</template>



<style scoped>
@import './HomeNav.css';
</style>


<script setup>
import { ref } from 'vue'
const search_input = ref('') // for testing

function handleSearch() {
  // Handle search logic here, not yet implemented
  console.log('Searching for:', search_input.value)
}


</script>