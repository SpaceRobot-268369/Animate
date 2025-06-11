<template>
  <div class="leaderboard-container">
    <h1 class="leaderboard-title">🏆 Top Contributors</h1>

    <section class="leaderboard-section">
      <h2 class="section-title">Top 3 Commenters</h2>
      <ul class="leaderboard-list">
        <li v-for="user in topCommenters" :key="user.user_id" class="leaderboard-item">
          <img :src="getAvatarUrl(user.avatar)" alt="avatar" class="avatar" />
          <span class="username">{{ user.username }}</span>
          <span class="score">{{ user.comment_count }} comments</span>
        </li>
      </ul>
    </section>

    <section class="leaderboard-section">
      <h2 class="section-title">Top 3 Favoriters</h2>
      <ul class="leaderboard-list">
        <li v-for="user in topFavoriters" :key="user.user_id" class="leaderboard-item">
          <img :src="getAvatarUrl(user.avatar)" alt="avatar" class="avatar" />
          <span class="username">{{ user.username }}</span>
          <span class="score">{{ user.favorite_count }} favorites</span>
        </li>
      </ul>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
const baseURL = import.meta.env.VITE_API_BASE_URL;

const topCommenters = ref([])
const topFavoriters = ref([])

onMounted(async () => {
  topCommenters.value = await fetchTop('/leaderboard/top-commenters')
  topFavoriters.value = await fetchTop('/leaderboard/top-favoriters')
})

async function fetchTop(endpoint) {
  try {
    const res = await fetch(`${baseURL}${endpoint}`)
    if (!res.ok) throw new Error('Failed to fetch leaderboard')
    return await res.json()
  } catch (err) {
    console.error(err)
    return []
  }
}

function getAvatarUrl(fileName) {
  return fileName
    ? `${baseURL}/uploads/avatars/${fileName}`
    : `${baseURL}/uploads/guest.png`
}
</script>

<style scoped>
@import './leaderboard.css';
</style>