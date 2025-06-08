<template>
  <div class="my-container">
    <button @click="goHome" class="back-button">← Back to Home</button>
    <h2 class="my-title">My Profile</h2>
    <button @click="goEdit" class="back-button">← Edit </button>
    <div class="profile-card">
      <img :src="user.avatar" alt="Avatar" class="avatar" />
      <div class="info">
        <p><strong>Email:</strong> {{ user.email }}</p>
        <p><strong>Description:</strong> {{ user.description }}</p>
      </div>
    </div>
    <div class="favorites-section">
      <h3>My Favorites</h3>
      <div class="favorites-grid">
        <div v-for="item in user.favorites" :key="item.id" class="favorite-card">
          <img :src="item.coverImage" alt="cover" class="favorite-cover" />
          <p>{{ item.title }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  name: 'MY',
  data() {
    return {
      user: {
        avatar: '',
        email: '',
        description: '',
        favorites: []
      }
    };
  },
  mounted() {
    this.fetchUserProfile();
  },
  methods: {
    async fetchUserProfile() {
      try {
        const response = await fetch('/api/my', {
          method: 'GET',
          credentials: 'include'
        });

        if (!response.ok) throw new Error('Network response was not ok');

        const data = await response.json();
        let avatarUrl = '/guest.png';
        if (data.avatar) {
          avatarUrl = data.avatar.startsWith('http')
          ? data.avatar
          : `http://localhost:3000/uploads/avatars/${data.avatar}`;
          }
          data.avatar = avatarUrl;
        this.user = data;
        this.user.favorites = data.favorites || [];
      } catch (err) {
        console.error('Failed to fetch user profile:', err);
      }
    },
    goHome() {
      window.location.href = '/home';
    },
    goEdit() {
      window.location.href = '/my-account';
    }
  }
};
</script>

<style src="./MY.css"></style>

