<template>
  <nav class="nav-bar">
    <div class="nav-logo">AniMate</div>

    <ul class="nav-menu">
      <li class="nav-item">
        <span>Home</span>
      </li>

      <li class="nav-item dropdown">
        <span>Explore ▾</span>
        <ul class="dropdown-menu">
          <li><a href="#">Characters</a></li>
          <li><a href="#">Quotes</a></li>
          <li><a href="#">Images</a></li>
        </ul>
      </li>

      <li class="nav-item dropdown">
        <span>Profile ▾</span>
        <ul class="dropdown-menu">
          <li><a href="#">Account</a></li>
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