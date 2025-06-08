<template>
  <div class="my-container">
    <button @click="goHome" class="back-button">← Back to Home</button>
    <h2 class="my-title">My Profile</h2>
    <button @click="goEdit" class="back-button">← Edit </button>
    <button @click="downloadData" class="download-button">⬇️ Download My Data</button>
    <div class="achievements">
      <span v-if="user.favorites.length >= 20">🥇 Gold Collector</span>
      <span v-else-if="user.favorites.length >= 10">🥈 Silver Collector</span>
      <span v-else-if="user.favorites.length >= 5">🥉 Bronze Collector</span>
      <span v-else>Collect more anime to earn medals!</span>
    </div>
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
          <a :href="`/anime/id/${item.id}`" class="favorite-link">
            <img :src="item.coverImage" alt="cover" class="favorite-cover" />
            <p class="favorite-title">{{ item.title }}</p>
          </a>
          <button class="btn remove-btn" @click="removeFavorite(item.id)">✕</button>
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
          : `http://139.84.201.140:3000/uploads/avatars/${data.avatar}`;
          }
          data.avatar = avatarUrl;
        // Map favorites to display format
        const mappedFavorites = (data.favorites || []).map(item => ({
          id: item.anime_id,
          title: item.anime_title,
          coverImage: item.anime_image_url
        }));
        this.user = {
          avatar: data.avatar,
          email: data.email,
          description: data.description,
          favorites: mappedFavorites
        };
      } catch (err) {
        console.error('Failed to fetch user profile:', err);
      }
    },
    goHome() {
      window.location.href = '/home';
    },
    goEdit() {
      window.location.href = '/my-account';
    },
    async removeFavorite(animeId) {
      try {
        const res = await fetch(`/api/my/favorites/${animeId}`, {
          method: 'DELETE',
          credentials: 'include'
        });
        const result = await res.json();
        if (!res.ok) throw new Error(result.message || 'Failed to remove favorite');
        // Update local list
        this.user.favorites = this.user.favorites.filter(item => item.id !== animeId);
      } catch (e) {
        console.error('Error removing favorite:', e);
        alert(`Unable to remove favorite: ${e.message}`);
      }
    },
    async downloadData() {
      try {
        const res = await fetch('/api/my/export', {
          method: 'GET',
          credentials: 'include'
        });
        if (!res.ok) throw new Error('Failed to export data');
        const blob = await res.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        const disposition = res.headers.get('Content-Disposition') || '';
        const match = disposition.match(/filename="(.+)"/);
        a.download = match ? match[1] : 'my_data.json';
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.URL.revokeObjectURL(url);
      } catch (err) {
        console.error('Download failed:', err);
        alert('Failed to download data. Please try again.');
      }
    }
  }
};
</script>

<style src="./MY.css"></style>
<style>
.download-button {
  margin-left: 0.5rem;
  padding: 0.5rem 1rem;
  background: #28a745;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
.download-button:hover {
  background: #218838;
}
.achievements {
  display: inline-block;
  margin-left: 1rem;
  font-size: 1rem;
  vertical-align: middle;
}
.achievements span {
  margin-right: 0.5rem;
}
</style>
